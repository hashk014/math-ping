package fr.mathping.app;

import android.content.Context;
import android.net.Uri;
import androidx.test.ext.junit.runners.AndroidJUnit4;
import androidx.test.platform.app.InstrumentationRegistry;
import org.json.JSONObject;
import org.junit.Test;
import org.junit.runner.RunWith;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.security.MessageDigest;
import java.util.Arrays;
import java.util.ArrayList;
import java.util.List;
import static org.junit.Assert.*;
import static org.junit.Assume.assumeTrue;

@RunWith(AndroidJUnit4.class)
public class AppUpdatesTest {
    private final Context app=InstrumentationRegistry.getInstrumentation().getTargetContext();
    private final Context tests=InstrumentationRegistry.getInstrumentation().getContext();

    @Test public void requiresValidatedWifiAndOrdersNumericVersions() {
        assertFalse(AppUpdates.usableWifi(null));
        assertTrue(AppUpdates.versionCode("1.10.0")>AppUpdates.versionCode("1.9.99"));
        assertEquals(-1,AppUpdates.versionCode("1.5.0-beta"));
        assertTrue(AppUpdates.usableWifi(true,false,true,true));
        assertFalse(AppUpdates.usableWifi(true,false,true,false));
        assertFalse(AppUpdates.usableWifi(false,true,true,true));
        assertFalse(AppUpdates.usableWifi(true,true,true,true));
        assertFalse(AppUpdates.usableWifi(true,false,false,true));
    }

    @Test public void equalAndOlderVersionsDoNotFetchAnApk() throws Exception {
        for(String version : new String[]{"1.0.0",app.getPackageManager().getPackageInfo(app.getPackageName(),0).versionName}) {
            List<String> requests=new ArrayList<>();
            AppUpdates.check(app,url->{
                requests.add(url);
                return text("{\"version\":\""+version+"\"}");
            },()->false);
            assertEquals(Arrays.asList(AppUpdates.RELEASES+"latest/download/update.json"),requests);
        }
    }

    @Test public void stagesOnlyACompleteMatchingUpgradeAndReopensItThroughTheInstallerUri() throws Exception {
        assumeTrue("Pass -PupdateFixtureDir to supply the signed upgrade APK",
            Arrays.asList(tests.getAssets().list("")).contains("newer.apk"));
        String version="9.99.99";
        File dest=AppUpdates.apk(app,version);
        AppUpdates.prefs(app).edit().remove(AppUpdates.READY).commit();
        boolean keep=false;
        try {
            MessageDigest digest=MessageDigest.getInstance("SHA-256");
            long size=0;
            byte[] buffer=new byte[32768];
            try (InputStream in=tests.getAssets().open("newer.apk")) {
                int n;
                while ((n=in.read(buffer))!=-1) { size+=n; digest.update(buffer,0,n); }
            }
            JSONObject manifest=new JSONObject().put("version",version).put("size",size)
                .put("sha256",AppUpdates.hex(digest.digest()));
            List<String> requests=new ArrayList<>();
            AppUpdates.Source good=url->{
                requests.add(url);
                return url.endsWith("/update.json") ? text(manifest.toString()) : tests.getAssets().open("newer.apk");
            };
            String validHash=manifest.getString("sha256");
            manifest.put("sha256",validHash.replaceAll("[0-9a-f]","0"));
            try { AppUpdates.check(app,good,()->false); fail("Corrupt digest accepted"); }
            catch (IOException expected) { assertEquals("",AppUpdates.ready(app)); }
            manifest.put("sha256",validHash);
            try {
                AppUpdates.check(app,url->url.endsWith("/update.json") ? text(manifest.toString()) : text("partial"),()->false);
                fail("Truncated APK accepted");
            } catch (IOException expected) { assertEquals("",AppUpdates.ready(app)); }
            assertFalse(AppUpdates.matchesPackage(app,new File(tests.getApplicationInfo().sourceDir),version));
            requests.clear();
            AppUpdates.check(app,good,()->false);
            assertEquals(Arrays.asList(AppUpdates.RELEASES+"latest/download/update.json",
                AppUpdates.RELEASES+"download/v9.99.99/Math-Ping.apk"),requests);
            assertEquals(version,AppUpdates.ready(app));
            assertTrue(AppUpdates.matchesPackage(app,dest,version));
            assertEquals(size,dest.length());
            Uri uri=UpdateFileProvider.getUriForFile(app,app.getPackageName()+".updates",dest);
            assertEquals("application/vnd.android.package-archive",app.getContentResolver().getType(uri));
            try (InputStream reopened=app.getContentResolver().openInputStream(uri)) {
                assertNotNull(reopened);
                assertEquals('P',reopened.read());
            }
            requests.clear();
            AppUpdates.check(app,good,()->false);
            assertEquals(1,requests.size());
            keep="true".equals(InstrumentationRegistry.getArguments().getString("keepUpdateFixture"));
            if (keep) assertTrue(Reminder.prefs(app).edit().putString("day:2000-01-01",
                "{\"status\":\"solved\",\"attempts\":1}").commit());
        } finally {
            if (!keep) {
                AppUpdates.prefs(app).edit().remove(AppUpdates.READY).commit();
                Files.deleteIfExists(dest.toPath());
            }
        }
    }

    private static InputStream text(String value) {
        return new ByteArrayInputStream(value.getBytes(StandardCharsets.UTF_8));
    }
}
