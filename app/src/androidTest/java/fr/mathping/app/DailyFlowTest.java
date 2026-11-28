package fr.mathping.app;

import android.Manifest;
import android.app.Instrumentation;
import android.app.NotificationManager;
import android.content.Context;
import android.content.Intent;
import android.os.SystemClock;
import android.view.ViewGroup;
import android.webkit.WebView;
import androidx.test.ext.junit.runners.AndroidJUnit4;
import androidx.test.platform.app.InstrumentationRegistry;
import java.time.LocalDate;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicReference;
import org.junit.Test;
import org.junit.runner.RunWith;
import static org.junit.Assert.*;

@RunWith(AndroidJUnit4.class)
public class DailyFlowTest {
    private final Instrumentation instrumentation = InstrumentationRegistry.getInstrumentation();
    private WebView web;
    private String js(String code) throws Exception {
        AtomicReference<String> result = new AtomicReference<>();
        CountDownLatch latch = new CountDownLatch(1);
        instrumentation.runOnMainSync(() -> web.evaluateJavascript(code, s -> {result.set(s); latch.countDown();}));
        assertTrue("WebView timeout", latch.await(10, TimeUnit.SECONDS));
        return result.get();
    }
    private void waitFor(String predicate) throws Exception {
        long end = SystemClock.elapsedRealtime() + 25000;
        while (SystemClock.elapsedRealtime() < end) {
            if ("true".equals(js(predicate))) return;
            SystemClock.sleep(150);
        }
        fail("État attendu : " + predicate + " / " + js("document.body.innerText"));
    }
    @Test public void dailyQuestionScratchpadHistoryAndNotification() throws Exception {
        Context c = instrumentation.getTargetContext();
        Reminder.prefs(c).edit().clear().commit();
        MainActivity activity = launch(c);
        try {
            waitFor("!!document.querySelector('[data-act=start]')");
            js("document.querySelector('[data-act=start]').click()");
            waitFor("!!document.querySelector('#form')");
            js("document.querySelector('[data-act=board]').click()");
            waitFor("!!document.querySelector('canvas')");
            js("window.restoreKey = Core.key; window.originalDay = day; Core.key = () => Core.fromOrdinal(Core.ordinal(originalDay)+1); refreshDay()");
            waitFor("!!document.querySelector('canvas') && reviewed === originalDay && reviewed !== day");
            js("document.querySelector('#sheet-close').click()");
            js("goBack(); document.querySelector('[data-act=resume]').click()");
            waitFor("!!document.querySelector('#form') && reviewed === originalDay");
            js("Core.key = window.restoreKey; refreshDay()");
            if (android.os.Build.VERSION.SDK_INT >= 33) {
                instrumentation.getUiAutomation().grantRuntimePermission(c.getPackageName(), Manifest.permission.POST_NOTIFICATIONS);
            }
            Reminder.prefs(c).edit().putBoolean("enabled",true).putInt("hour",0).putInt("minute",0).commit();
            Intent daily = new Intent(c, Reminder.class).setAction("fr.mathping.app.DAILY");
            NotificationManager manager = c.getSystemService(NotificationManager.class);
            instrumentation.runOnMainSync(() -> new Reminder().onReceive(c,daily));
            awaitNotification(manager, true);
            js("document.querySelector('[data-act=ask-correction]').click(); document.querySelector('[data-act=reveal]').click()");
            waitFor("!!document.querySelector('.solution')");
            awaitNotification(manager, false);
            assertTrue(Reminder.prefs(c).contains("day:" + LocalDate.now()));
            Reminder.prefs(c).edit().remove("notified").commit();
            instrumentation.runOnMainSync(() -> new Reminder().onReceive(c,daily));
            assertFalse(Reminder.prefs(c).contains("notified"));
            js("document.querySelector('main [data-go=stats]').click()");
            waitFor("document.querySelectorAll('.date-cell.guided').length === 1");
            instrumentation.runOnMainSync(activity::finish);
            instrumentation.waitForIdleSync();
            activity = launch(c);
            waitFor("!!document.querySelector('[data-act=start]') && document.querySelector('[data-act=start]').innerText.includes('Revoir')");
        } finally {
            Reminder.prefs(c).edit().putBoolean("enabled",false).commit();
            Reminder.schedule(c);
            instrumentation.runOnMainSync(activity::finish);
        }
    }
    private MainActivity launch(Context c) {
        MainActivity a = (MainActivity) instrumentation.startActivitySync(
            new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
        instrumentation.runOnMainSync(() -> {
            ViewGroup root = a.findViewById(android.R.id.content);
            web = (WebView) root.getChildAt(0);
        });
        return a;
    }
    private void awaitNotification(NotificationManager manager, boolean expected) {
        long end = SystemClock.elapsedRealtime() + 5000;
        while (SystemClock.elapsedRealtime() < end) {
            if ((manager.getActiveNotifications().length > 0) == expected) return;
            SystemClock.sleep(100);
        }
        fail("Notification attendue : " + expected);
    }
}

