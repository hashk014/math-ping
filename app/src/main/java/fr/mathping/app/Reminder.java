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
import java.util.ArrayList;
import java.util.List;

public final class Reminder extends BroadcastReceiver {
    static final String CHANNEL = "daily";
    static final String RING = "fr.mathping.app.DAILY";
    private static final int FLAGS = PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT;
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
    static List<ZonedDateTime> times(LocalDate day, LocalTime hour, java.time.ZoneId zone) {
        List<ZonedDateTime> slots = new ArrayList<>();
        ZonedDateTime initial = day.atTime(hour).atZone(zone);
        slots.add(initial);
        for (int minutes : new int[]{60,150}) {
            ZonedDateTime follow = initial.plusMinutes(minutes);
            if (follow.toLocalDate().equals(day) && !follow.toLocalTime().isAfter(LocalTime.of(22,0))) slots.add(follow);
        }
        return slots;
    }
    private static Intent message(Context c) {
        return new Intent(c, Reminder.class).setAction(RING);
    }
    static void restoreIfNeeded(Context c) {
        if (!prefs(c).getBoolean("enabled", false)) return;
        PendingIntent existing = PendingIntent.getBroadcast(c, 1, message(c),
            PendingIntent.FLAG_NO_CREATE | PendingIntent.FLAG_IMMUTABLE);
        if (existing == null) schedule(c);
    }
    static void schedule(Context c) {
        SharedPreferences p = prefs(c);
        AlarmManager alarms = c.getSystemService(AlarmManager.class);
        if (!p.getBoolean("enabled", false)) {
            PendingIntent old=PendingIntent.getBroadcast(c,1,message(c),FLAGS);
            alarms.cancel(old);
            old.cancel();
            cancelVisible(c);
            return;
        }
        ZonedDateTime now=ZonedDateTime.now();
        LocalTime time=LocalTime.of(p.getInt("hour",18),p.getInt("minute",30));
        for(int offset=0; offset<=1; offset++) {
            LocalDate day=now.toLocalDate().plusDays(offset);
            List<ZonedDateTime> slots=times(day,time,now.getZone());
            for(int i=0; i<slots.size(); i++) {
                ZonedDateTime slot=slots.get(i);
                if(!slot.isAfter(now) || (i>0 && p.contains("day:"+day))) continue;
                if(day.toString().equals(p.getString("pingDate","")) && i<=p.getInt("pingStage",-1)) continue;
                Intent intent=message(c).putExtra("day",day.toString()).putExtra("stage",i)
                    .putExtra("at",slot.toInstant().toEpochMilli());
                alarms.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, slot.toInstant().toEpochMilli(),
                    PendingIntent.getBroadcast(c,1,intent,FLAGS));
                return;
            }
        }
    }
    static void cancelVisible(Context c) {
        c.getSystemService(NotificationManager.class).cancel(1);
    }
    @Override public void onReceive(Context c, Intent intent) {
        deliver(c,intent,ZonedDateTime.now());
        schedule(c);
    }
    static void deliver(Context c, Intent intent, ZonedDateTime now) {
        SharedPreferences p=prefs(c);
        long epoch=now.toInstant().toEpochMilli();
        String today=now.toLocalDate().toString();
        int stage=intent.getIntExtra("stage",-1);
        boolean done=p.contains("day:"+today);
        boolean duplicate=today.equals(p.getString("pingDate","")) && stage<=p.getInt("pingStage",-1);
        boolean due=RING.equals(intent.getAction()) && today.equals(intent.getStringExtra("day"))
            && stage>=0 && stage<3 && epoch>=intent.getLongExtra("at",Long.MAX_VALUE);
        boolean quiet=stage>0 && (now.toLocalTime().isAfter(LocalTime.of(22,0))
            || epoch-p.getLong("lastPing",0L)<45*60000L);
        if(due && !duplicate && !quiet && (stage==0 || !done) && p.getBoolean("enabled",false) && permitted(c)) {
            boolean follow=stage>0 && today.equals(p.getString("pingDate",""));
            String title=done?"Défi du jour terminé":follow?"Ton défi t’attend encore":"Le défi du jour est prêt";
            String body=done?"Retrouve ton corrigé et ta série dans Math-Ping.":
                follow?"Ton brouillon est prêt quand tu veux reprendre.":"Une question des annales Geipi Polytech à découvrir.";
            PendingIntent open=PendingIntent.getActivity(c,2,new Intent(c,MainActivity.class).setAction(RING)
                .setFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP|Intent.FLAG_ACTIVITY_SINGLE_TOP),FLAGS);
            Notification note=new Notification.Builder(c,CHANNEL).setSmallIcon(R.drawable.ping)
                .setContentTitle(title).setContentText(body).setContentIntent(open).setAutoCancel(true).build();
            c.getSystemService(NotificationManager.class).notify(1,note);
            p.edit().putString("pingDate",today).putInt("pingStage",stage).putLong("lastPing",epoch).apply();
        }

    }
}
