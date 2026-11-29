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
    private void enterConcours() throws Exception {
        waitFor("document.readyState==='complete' && (!!document.querySelector('[data-course=geipi]') || !!document.querySelector('[data-act=start]'))");
        js("if(document.querySelector('[data-course=geipi]')){document.querySelector('[data-course=geipi]').click();document.querySelector('.course-save').click()}");
    }
    @Test public void manualUpdateCheckReportsItsOutcomeAfterARecentCheck() throws Exception {
        Context context=instrumentation.getTargetContext();
        AppUpdates.prefs(context).edit().putLong("checked",System.currentTimeMillis()).commit();
        MainActivity activity=launch(context);
        try {
            enterConcours();
            waitFor("!!document.querySelector('[data-go=stats]')");
            js("document.querySelector('[data-go=stats]').click(); document.querySelector('#update-prefs summary').click(); document.querySelector('#update-action').click()");
            android.net.ConnectivityManager manager=context.getSystemService(android.net.ConnectivityManager.class);
            if (!AppUpdates.usableWifi(manager.getNetworkCapabilities(manager.getActiveNetwork()))) {
                waitFor("manualUpdateStatus==='wifi' && !document.querySelector('#update-action').disabled && document.querySelector('#update-status').innerText.includes('Connecte-toi')");
            } else {
                waitFor("['current','ready','error'].includes(manualUpdateStatus)");
            }
        } finally { instrumentation.runOnMainSync(activity::finish); }
    }

    @Test public void dailyQuestionScratchpadHistoryAndNotification() throws Exception {
        Context c = instrumentation.getTargetContext();
        Reminder.prefs(c).edit().clear().commit();
        MainActivity activity = launch(c);
        try {
            enterConcours();
            waitFor("!!document.querySelector('[data-act=start]')");
            assertWebViewInsideSystemBars();
            waitFor("getComputedStyle(document.documentElement).colorScheme === (MathPing.prefersDark()?'dark':'light')");
            js("document.querySelector('#nav [data-go=library]').click(); document.querySelector('.topic-list summary').click(); document.querySelector('[data-paper=\"2026-I-A\"]').click()");
            waitFor("!!document.querySelector('.math-statement .mfrac') && !!document.querySelector('.problem math')");
            js("document.fonts.ready.then(()=>window.localMathFonts=[...document.fonts].some(f=>f.family.includes('KaTeX') && f.status==='loaded'))");
            waitFor("window.localMathFonts===true");
            js("document.querySelector('.model summary').click()");
            waitFor("document.querySelector('.method-start').innerText.includes('conjugué') && document.querySelector('.steps').lastElementChild.classList.contains('solution')");
            js("document.querySelector('#nav [data-go=home]').click()");
            js("document.querySelector('[data-act=practice]').click()");
            waitFor("screen==='practice' && !!document.querySelector('#form')");
            js("window.firstPracticeId=practice.session.item.id; document.querySelector('.assistance summary').click(); document.querySelector('[data-act=ask-correction]').click(); document.querySelector('[data-act=reveal]').click()");
            waitFor("screen==='practiceResult' && !!document.querySelector('.solution')");
            js("document.querySelector('[data-act=practice-next]').click()");
            waitFor("screen==='practice' && practice.session.item.id!==window.firstPracticeId && !historyDays[day]");
            js("document.querySelector('[data-act=board]').click()");
            waitFor("!!document.querySelector('canvas')");
            if ("true".equals(InstrumentationRegistry.getArguments().getString("themeCycle"))) {
                try {
                    waitFor("getComputedStyle(document.documentElement).colorScheme==='dark'");
                    setEmulatorNight("no");
                    waitFor("getComputedStyle(document.documentElement).colorScheme==='light' && !!document.querySelector('canvas')");
                } finally { setEmulatorNight("yes"); }
                waitFor("getComputedStyle(document.documentElement).colorScheme==='dark' && !!document.querySelector('canvas')");
            }
            assertWebViewInsideSystemBars();
            js("goBack(); goBack()");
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
            java.time.ZonedDateTime time = LocalDate.now().atTime(9,0).atZone(java.time.ZoneId.systemDefault());
            Intent daily = new Intent(c, Reminder.class).setAction(Reminder.RING)
                .putExtra("day",LocalDate.now().toString()).putExtra("at",time.toInstant().toEpochMilli()).putExtra("stage",0);
            NotificationManager manager = c.getSystemService(NotificationManager.class);
            instrumentation.runOnMainSync(() -> Reminder.deliver(c,daily,time));
            awaitNotification(manager, true);
            daily.putExtra("stage",1);
            instrumentation.runOnMainSync(() -> Reminder.deliver(c,daily,time.plusHours(1)));
            assertEquals(1,Reminder.prefs(c).getInt("pingStage",-1));
            awaitTitle(manager,"Ton défi t’attend encore");
            js("document.querySelector('.assistance summary').click(); document.querySelector('[data-act=ask-correction]').click(); document.querySelector('[data-act=reveal]').click()");
            waitFor("!!document.querySelector('.solution')");
            awaitNotification(manager, false);
            assertTrue(Reminder.prefs(c).contains("day:" + LocalDate.now()));
            daily.putExtra("stage",2);
            instrumentation.runOnMainSync(() -> Reminder.deliver(c,daily,time.plusMinutes(150)));
            awaitNotification(manager,false);
            assertEquals(1,Reminder.prefs(c).getInt("pingStage",-1));
            js("document.querySelector('main [data-go=home]').click(); document.querySelector('#nav [data-go=stats]').click()");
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
            web = (WebView) ((ViewGroup)root.getChildAt(0)).getChildAt(0);
        });
        return a;
    }
    @Test public void writtenComparisonKeepsTheDraftAndRecordsOnlyTheChosenOutcome() throws Exception {
        Context c=instrumentation.getTargetContext();
        Reminder.prefs(c).edit().clear().commit();
        MainActivity activity=launch(c);
        try {
            enterConcours();
            js("window.beforeReset=true; localStorage.clear(); location.reload()");
            waitFor("!window.beforeReset && document.readyState==='complete' && document.querySelectorAll('[data-course]').length===4 && Object.keys(historyDays).length===0");
            js("document.querySelector('[data-course=seconde]').click(); document.querySelector('.course-save').click()");
            waitFor("interests.join('+')==='seconde' && exerciseFor(day).level==='seconde'");
            js("document.querySelector('[data-go=stats]').click(); document.querySelector('[data-go=courses]').click(); document.querySelector('[data-course=geipi]').click(); document.querySelector('.course-save').click()");
            waitFor("interests.join('+')==='seconde+geipi' && coursePool().size===1062");
            js("reservations[day]={id:'2021-I-16',round:1}; persistReservations(); document.querySelector('[data-act=start]').click()");
            js("document.querySelector('#form button').click()");
            waitFor("document.activeElement.id==='compare-title' && !historyDays[day]");
            js("document.querySelector('[data-act=board]').click()");
            waitFor("!!document.querySelector('canvas')");
            js("goBack(); document.querySelector('[data-act=back]').click()");
            waitFor("screen==='exercise' && document.querySelector('textarea')?.value===''");
            js("document.querySelector('textarea').value='Arrivée moins départ'; document.querySelector('textarea').dispatchEvent(new Event('input')); document.querySelector('#form button').click()");
            waitFor("document.querySelector('.written-review p')?.textContent==='Arrivée moins départ'");
            js("goBack()");
            waitFor("document.querySelector('textarea')?.value==='Arrivée moins départ'");
            js("document.querySelector('#form button').click(); document.querySelector('[data-act=self-solved]').click()");
            waitFor("screen==='result' && historyDays[day].status==='solved' && document.querySelector('.written-review p')?.textContent==='Arrivée moins départ'");
            js("document.querySelector('main [data-go=home]').click(); practice.remaining=['2026-I-2']; document.querySelector('[data-act=practice]').click(); document.querySelector('#form button').click()");
            waitFor("screen==='practice' && !!document.querySelector('#compare-title') && practice.total===0");
            js("document.querySelector('[data-act=reveal]').click()");
            waitFor("screen==='practiceResult' && practice.total===1 && practice.solved===0");
            js("document.querySelector('[data-act=practice-next]').click()");
            waitFor("screen==='practice' && !!document.querySelector('#form')");
        } finally {
            js("localStorage.clear()");
            Reminder.prefs(c).edit().clear().commit();
            instrumentation.runOnMainSync(activity::finish);
        }
    }
    private void setEmulatorNight(String mode) throws Exception {
        try (java.io.InputStream result=new android.os.ParcelFileDescriptor.AutoCloseInputStream(
                instrumentation.getUiAutomation().executeShellCommand("cmd uimode night "+mode))) {
            while(result.read()!=-1) { /* Wait for the configuration command to finish. */ }
        }
    }
    private void assertWebViewInsideSystemBars() {
        if (android.os.Build.VERSION.SDK_INT < 30) return;
        instrumentation.runOnMainSync(() -> {
            android.view.WindowInsets insets = web.getRootWindowInsets();
            android.graphics.Insets bars = insets.getInsets(android.view.WindowInsets.Type.systemBars()
                | android.view.WindowInsets.Type.displayCutout());
            int[] origin = new int[2];
            web.getLocationInWindow(origin);
            assertTrue("The test device must show its status bar", bars.top > 0);
            assertTrue("Web content overlaps the status bar", origin[1] >= bars.top);
            assertTrue("Web content overlaps the navigation bar",
                origin[1]+web.getHeight() <= web.getRootView().getHeight()-bars.bottom);
        });
    }
    private void awaitNotification(NotificationManager manager, boolean expected) {
        long end = SystemClock.elapsedRealtime() + 5000;
        while (SystemClock.elapsedRealtime() < end) {
            if ((manager.getActiveNotifications().length > 0) == expected) return;
            SystemClock.sleep(100);
        }
        fail("Notification attendue : " + expected);
    }
    private void awaitTitle(NotificationManager manager,String title) {
        long end=SystemClock.elapsedRealtime()+5000;
        while(SystemClock.elapsedRealtime()<end) {
            for(android.service.notification.StatusBarNotification n:manager.getActiveNotifications())
                if(title.equals(n.getNotification().extras.getString(android.app.Notification.EXTRA_TITLE))) return;
            SystemClock.sleep(100);
        }
        fail("Notification attendue : "+title);
    }
    @Test public void reminderSlotsRespectLocalDateAndEveningCutoff() {
        java.time.ZoneId zone=java.time.ZoneId.of("Europe/Paris");
        LocalDate date=LocalDate.of(2026,3,29);
        java.util.List<java.time.ZonedDateTime> slots=Reminder.times(date,java.time.LocalTime.of(18,30),zone);
        assertEquals(3,slots.size());
        assertEquals(java.time.LocalTime.of(21,0),slots.get(2).toLocalTime());
        assertEquals(1,Reminder.times(date,java.time.LocalTime.of(23,50),zone).size());
    }
}

