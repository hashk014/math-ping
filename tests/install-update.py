"""Exercise the Android confirmation screen on the disposable CI emulator."""
import re
import subprocess
import time
import xml.etree.ElementTree as ET


def adb(*args):
    return subprocess.check_output(["adb", *args], text=True)


def tap_when(accept):
    deadline = time.monotonic() + 45
    while time.monotonic() < deadline:
        adb("shell", "uiautomator", "dump", "/data/local/tmp/mathping-window.xml")
        xml = adb("shell", "cat", "/data/local/tmp/mathping-window.xml")
        for node in ET.fromstring(xml).iter("node"):
            if accept(node.attrib) and node.get("enabled") == "true":
                x1, y1, x2, y2 = map(int, re.findall(r"\d+", node.get("bounds")))
                adb("shell", "input", "tap", str((x1+x2)//2), str((y1+y2)//2))
                return
        time.sleep(1)
    raise RuntimeError("Expected installer control missing: " + xml[-4000:])


package = "fr.mathping.app"
adb("install", "-r", "app/build/outputs/apk/debug/app-debug.apk")
adb("install", "-r", "app/build/outputs/apk/androidTest/debug/app-debug-androidTest.apk")
result = adb("shell", "am", "instrument", "-w", "-e", "keepUpdateFixture", "true",
             "-e", "class", package + ".AppUpdatesTest#stagesOnlyACompleteMatchingUpgradeAndReopensItThroughTheInstallerUri",
             package + ".test/androidx.test.runner.AndroidJUnitRunner")
if "OK (1 test)" not in result:
    raise RuntimeError(result)
adb("shell", "appops", "set", package, "REQUEST_INSTALL_PACKAGES", "allow")
adb("shell", "am", "start", "-W", "-n", package + "/.MainActivity")
tap_when(lambda n: n["package"] == package and "Installer" in (n["text"], n["content-desc"]))
tap_when(lambda n: ("packageinstaller" in n["package"] or "permissioncontroller" in n["package"])
         and (n["resource-id"].endswith(("/button1", "/ok_button", "/install_button"))
              or n["text"].lower() in {"update", "install", "mettre à jour", "installer"}))
for attempt in range(40):
    if "versionName=9.99.99" in adb("shell", "dumpsys", "package", package):
        saved = adb("shell", "run-as", package, "cat", "shared_prefs/mathping.xml")
        if "day:2000-01-01" not in saved:
            raise RuntimeError("Daily history missing after the upgrade")
        print("Signed in-place update to 9.99.99 confirmed, daily history preserved")
        break
    time.sleep(1)
else:
    raise RuntimeError("Android did not install the newer version")
