package fr.mathping.app;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.ZonedDateTime;

public final class Reminder extends BroadcastReceiver {
    static final String CHANNEL = "daily";
    private static final String RING = "fr.mathping.app.DAILY";
    static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences("mathping", Context.MODE_PRIVATE);
    }
    static void channel(Context c) {
        c.getSystemService(NotificationManager.class).createNotificationChannel(
            new NotificationChannel(CHANNEL, "Défi quotidien", NotificationManager.IMPORTANCE_DEFAULT));
    }
    static boolean permitted(Context c) {
        NotificationManager manager = c.getSystemService(NotificationManager.class);
        NotificationChannel ch = manager.getNotificationChannel(CHANNEL);
        return manager.areNotificationsEnabled() && ch != null && ch.getImportance() != NotificationManager.IMPORTANCE_NONE;
    }
    static void restoreIfNeeded(Context c) {
        if (!prefs(c).getBoolean("enabled", false)) return;
        PendingIntent existing = PendingIntent.getBroadcast(c, 1, new Intent(c, Reminder.class).setAction(RING),
            PendingIntent.FLAG_NO_CREATE | PendingIntent.FLAG_IMMUTABLE);
        if (existing == null) schedule(c);
    }
    static void schedule(Context c) {
        SharedPreferences p = prefs(c);
        AlarmManager alarms = c.getSystemService(AlarmManager.class);
        PendingIntent intent = PendingIntent.getBroadcast(c, 1, new Intent(c, Reminder.class).setAction(RING),
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        if (!p.getBoolean("enabled", false)) {
            alarms.cancel(intent);
            cancelVisible(c);
            return;
        }
        ZonedDateTime now = ZonedDateTime.now();
        LocalTime time = LocalTime.of(p.getInt("hour", 18), p.getInt("minute", 30));
        ZonedDateTime next = now.toLocalDate().atTime(time).atZone(now.getZone());
        if (!next.isAfter(now)) next = now.toLocalDate().plusDays(1).atTime(time).atZone(now.getZone());
        alarms.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, next.toInstant().toEpochMilli(), intent);
    }
    static void cancelVisible(Context c) {
        c.getSystemService(NotificationManager.class).cancel(1);
    }
    @Override public void onReceive(Context c, Intent intent) {
        SharedPreferences p = prefs(c);
        String today = LocalDate.now().toString();
        LocalTime time = LocalTime.of(p.getInt("hour", 18), p.getInt("minute", 30));
        if (RING.equals(intent.getAction()) && p.getBoolean("enabled", false) && permitted(c)
                && !LocalTime.now().isBefore(time) && !p.contains("day:" + today)
                && !today.equals(p.getString("notified", ""))) {
            PendingIntent open = PendingIntent.getActivity(c, 2, new Intent(c, MainActivity.class).setAction(RING)
                .setFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP),
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
            Notification note = new Notification.Builder(c, CHANNEL).setSmallIcon(R.drawable.ping)
                .setContentTitle("Ton défi de maths t’attend")
                .setContentText("Une question et ton brouillon pour préparer Geipi Polytech.")
                .setContentIntent(open).setAutoCancel(true).build();
            c.getSystemService(NotificationManager.class).notify(1, note);
            p.edit().putString("notified", today).apply();
        }
        schedule(c);
    }
}

