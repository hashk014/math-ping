package fr.mathping.app;

import android.app.job.JobInfo;
import android.app.job.JobParameters;
import android.app.job.JobScheduler;
import android.app.job.JobService;
import android.content.ComponentName;
import android.content.Context;
import android.net.NetworkCapabilities;
import android.net.NetworkRequest;
import android.os.Build;
import java.util.concurrent.atomic.AtomicBoolean;

public final class UpdateJob extends JobService {
    private static final int ID = 14001;
    private final android.os.Handler main = new android.os.Handler(android.os.Looper.getMainLooper());
    private AtomicBoolean cancelled;

    static void schedule(Context context) {
        JobScheduler scheduler=context.getSystemService(JobScheduler.class);
        if (scheduler.getPendingJob(ID)!=null) return;
        JobInfo.Builder job=new JobInfo.Builder(ID,new ComponentName(context,UpdateJob.class))
            .setPeriodic(AppUpdates.CHECK_INTERVAL).setPersisted(true);
        if (Build.VERSION.SDK_INT>=28) {
            job.setRequiredNetwork(new NetworkRequest.Builder().addTransportType(NetworkCapabilities.TRANSPORT_WIFI)
                .addCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET).build());
        } else job.setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY);
        scheduler.schedule(job.build());
    }

    @Override public boolean onStartJob(JobParameters params) {
        AtomicBoolean stop=new AtomicBoolean();
        cancelled=stop;
        AppUpdates.checkAsync(this,stop::get,()->main.post(()->{
            if (!stop.get()) jobFinished(params,false);
        }));
        return true;
    }

    @Override public boolean onStopJob(JobParameters params) {
        if (cancelled!=null) cancelled.set(true);
        return true;
    }
}
