package fr.mathping.app;

import android.content.Context;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.Signature;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.os.Build;
import android.util.Log;

import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.FilterInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Arrays;
import java.util.HashSet;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.function.BooleanSupplier;
import java.util.function.Consumer;

final class AppUpdates {
    static final String RELEASES = "https://github.com/hashk014/math-ping/releases/";
    static final String READY = "readyVersion";
    static final long CHECK_INTERVAL = 6 * 60 * 60 * 1000L;
    private static final long MAX_APK_SIZE = 96 * 1024 * 1024L;
    private static final ExecutorService WORK = Executors.newSingleThreadExecutor();
    private static long failedAt;

    interface Source { InputStream open(String address) throws IOException; }

    static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences("app-updates", Context.MODE_PRIVATE);
    }

    static int versionCode(String version) {
        if (version == null || !version.matches("(0|[1-9][0-9]{0,4})\\.(0|[1-9][0-9]?)\\.(0|[1-9][0-9]?)")) return -1;
        String[] parts = version.split("\\.");
        return Integer.parseInt(parts[0])*10000 + Integer.parseInt(parts[1])*100 + Integer.parseInt(parts[2]);
    }

    static boolean usableWifi(NetworkCapabilities caps) {
        return caps!=null && usableWifi(caps.hasTransport(NetworkCapabilities.TRANSPORT_WIFI),
            caps.hasTransport(NetworkCapabilities.TRANSPORT_CELLULAR),
            caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_NOT_VPN),
            caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_VALIDATED));
    }

    static boolean usableWifi(boolean wifi, boolean cellular, boolean direct, boolean validated) {
        return wifi && !cellular && direct && validated;
    }

    private static Network wifi(Context c) {
        ConnectivityManager manager = c.getSystemService(ConnectivityManager.class);
        Network network = manager.getActiveNetwork();
        return network != null && usableWifi(manager.getNetworkCapabilities(network)) ? network : null;
    }

    static File apk(Context c, String version) {
        if (versionCode(version)<0) throw new IllegalArgumentException("Version invalide");
        return new File(c.getFilesDir(), "updates/ready/Math-Ping-"+version+".apk");
    }

    static String ready(Context c) {
        String version = prefs(c).getString(READY, "");
        return versionCode(version)>installedCode(c) && apk(c,version).isFile() ? version : "";
    }

    private static int installedCode(Context c) {
        try { return c.getPackageManager().getPackageInfo(c.getPackageName(),0).versionCode; }
        catch (PackageManager.NameNotFoundException e) { throw new IllegalStateException(e); }
    }

    static void checkAsync(Context context, BooleanSupplier stopped, Runnable finished) {
        enqueue(context, stopped, false, outcome -> { if (finished!=null) finished.run(); });
    }

    static void checkNow(Context context, Consumer<String> finished) {
        enqueue(context, () -> false, true, finished);
    }

    private static void enqueue(Context context, BooleanSupplier stopped, boolean manual, Consumer<String> finished) {
        Context c = context.getApplicationContext();
        WORK.execute(() -> {
            String outcome="error";
            try {
                long now = System.currentTimeMillis();
                SharedPreferences store = prefs(c);
                String stored = store.getString(READY, "");
                if (versionCode(stored)>=0 && versionCode(stored)<=installedCode(c)) {
                    Files.deleteIfExists(apk(c,stored).toPath());
                    store.edit().remove(READY).apply();
                }
                long last = store.getLong("checked",0);
                boolean recent=(now>=last && now-last<CHECK_INTERVAL) || (now>=failedAt && now-failedAt<60000);
                if (stopped.getAsBoolean() || (!manual && recent)) return;
                Network network = wifi(c);
                if (network==null) { outcome="wifi"; return; }
                // Every request, including CDN redirects, uses this particular network's sockets.
                // Losing Wi-Fi cannot restart a transfer using mobile data.
                check(c,address -> open(network,address),stopped);
                if (!stopped.getAsBoolean()) store.edit().putLong("checked",now).apply();
                outcome=ready(c).isEmpty() ? "current" : "ready";
            } catch (IOException | JSONException e) {
                failedAt = System.currentTimeMillis();
                Log.i("MathPingUpdate","Vérification différée",e);
            } finally {
                finished.accept(outcome);
            }
        });
    }

    static void check(Context c, Source source, BooleanSupplier stopped) throws IOException, JSONException {
        JSONObject manifest;
        try (InputStream in=source.open(RELEASES+"latest/download/update.json")) {
            ByteArrayOutputStream body=new ByteArrayOutputStream();
            byte[] bytes=new byte[1024];
            int n;
            while ((n=in.read(bytes))!=-1) {
                if (body.size()+n>8192) throw new IOException("Descriptif trop grand");
                body.write(bytes,0,n);
            }
            manifest=new JSONObject(body.toString(StandardCharsets.UTF_8.name()));
        }
        String version=manifest.getString("version");
        int target=versionCode(version);
        if (target<0) throw new IOException("Version invalide");
        if (target<=installedCode(c) || target<=versionCode(ready(c)) || stopped.getAsBoolean()) return;
        long size=manifest.getLong("size");
        String hash=manifest.getString("sha256");
        if (size<=0 || size>MAX_APK_SIZE || !hash.matches("[0-9a-f]{64}")) throw new IOException("Descriptif invalide");
        File dest=apk(c,version);
        Files.createDirectories(dest.getParentFile().toPath());
        File part=new File(c.getFilesDir(),"updates/download.part.apk");
        try {
            MessageDigest digest=sha256();
            try (InputStream in=source.open(RELEASES+"download/v"+version+"/Math-Ping.apk");
                 FileOutputStream out=new FileOutputStream(part)) {
                byte[] bytes=new byte[32768];
                long total=0;
                int n;
                while ((n=in.read(bytes))!=-1) {
                    total+=n;
                    if (stopped.getAsBoolean() || total>size) throw new IOException("Transfert interrompu");
                    digest.update(bytes,0,n);
                    out.write(bytes,0,n);
                }
                if (total!=size || !hash.equals(hex(digest.digest()))) throw new IOException("APK incomplète ou altérée");
            }
            if (!matchesPackage(c,part,version)) throw new IOException("Identité de l’APK incorrecte");
            if (stopped.getAsBoolean()) return;
            String old=ready(c);
            Files.move(part.toPath(),dest.toPath(),StandardCopyOption.ATOMIC_MOVE,StandardCopyOption.REPLACE_EXISTING);
            prefs(c).edit().putString(READY,version).apply();
            if (!old.isEmpty() && !old.equals(version)) Files.deleteIfExists(apk(c,old).toPath());
        } finally {
            Files.deleteIfExists(part.toPath());
        }
    }

    static boolean matchesPackage(Context c, File file, String version) {
        PackageManager pm=c.getPackageManager();
        int flags=Build.VERSION.SDK_INT>=28 ? PackageManager.GET_SIGNING_CERTIFICATES : PackageManager.GET_SIGNATURES;
        PackageInfo candidate=pm.getPackageArchiveInfo(file.getAbsolutePath(),flags);
        if (candidate==null || !c.getPackageName().equals(candidate.packageName)
            || !version.equals(candidate.versionName) || versionCode(version)!=candidate.versionCode) return false;
        try {
            Signature[] current=signers(pm.getPackageInfo(c.getPackageName(),flags)), incoming=signers(candidate);
            return current!=null && current.length>0 && incoming!=null &&
                new HashSet<>(Arrays.asList(current)).equals(new HashSet<>(Arrays.asList(incoming)));
        } catch (PackageManager.NameNotFoundException e) { return false; }
    }

    private static Signature[] signers(PackageInfo pkg) {
        if (Build.VERSION.SDK_INT>=28) return pkg.signingInfo==null ? null : pkg.signingInfo.getApkContentsSigners();
        return pkg.signatures;
    }

    private static MessageDigest sha256() {
        try { return MessageDigest.getInstance("SHA-256"); }
        catch (NoSuchAlgorithmException e) { throw new AssertionError(e); }
    }

    static String hex(byte[] bytes) {
        StringBuilder text=new StringBuilder(bytes.length*2);
        for (byte b:bytes) text.append(String.format(Locale.ROOT,"%02x",b & 255));
        return text.toString();
    }

    private static InputStream open(Network network, String address) throws IOException {
        URL url=new URL(address);
        for (int redirects=0;redirects<=5;redirects++) {
            String host=url.getHost();
            if (!"https".equals(url.getProtocol()) || !(host.equals("github.com") || host.endsWith(".githubusercontent.com")))
                throw new IOException("Hôte de téléchargement inattendu");
            HttpURLConnection connection=(HttpURLConnection)network.openConnection(url);
            connection.setInstanceFollowRedirects(false);
            connection.setConnectTimeout(12000);
            connection.setReadTimeout(20000);
            connection.setRequestProperty("User-Agent","Math-Ping Android");
            try {
                int code=connection.getResponseCode();
                if (code==HttpURLConnection.HTTP_OK) return new FilterInputStream(connection.getInputStream()) {
                    @Override public void close() throws IOException {
                        try { super.close(); } finally { connection.disconnect(); }
                    }
                };
                String location=connection.getHeaderField("Location");
                if (code<300 || code>=400 || location==null) throw new IOException("HTTP "+code);
                url=new URL(url,location);
            } catch (IOException e) { connection.disconnect(); throw e; }
            connection.disconnect();
        }
        throw new IOException("Trop de redirections");
    }
}
