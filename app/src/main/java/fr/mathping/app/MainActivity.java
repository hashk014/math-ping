package fr.mathping.app;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.content.res.Configuration;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.Uri;
import android.content.ActivityNotFoundException;
import android.widget.Toast;
import android.view.WindowInsets;
import android.webkit.*;
import android.widget.FrameLayout;
import java.io.IOException;
import java.time.LocalDate;
import org.json.JSONObject;

public final class MainActivity extends Activity {
    private WebView web;
    private FrameLayout viewport;
    private boolean ready;
    private boolean openDaily;
    private boolean awaitingInstallPermission;
    private final ConnectivityManager.NetworkCallback wifiChanges = new ConnectivityManager.NetworkCallback() {
        @Override public void onCapabilitiesChanged(Network network, NetworkCapabilities caps) {
            if (AppUpdates.usableWifi(caps)) AppUpdates.checkAsync(MainActivity.this,()->false,null);
        }
    };
    private final SharedPreferences.OnSharedPreferenceChangeListener updateChanges = (store,key)->{
        if (AppUpdates.READY.equals(key) && ready) web.evaluateJavascript("window.refreshUpdate?.()",null);
    };
    private static final String HOST = "app.mathping.local";
    private static final String HOME_URL = "https://" + HOST + "/index.html";

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        awaitingInstallPermission=state!=null && state.getBoolean("awaitingInstallPermission");
        Reminder.channel(this);
        Reminder.restoreIfNeeded(this);
        UpdateJob.schedule(this);
        openDaily = "fr.mathping.app.DAILY".equals(getIntent().getAction());
        web = new WebView(this);
        viewport = new FrameLayout(this);
        viewport.addView(web);
        applyAppearance();
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            // Size the WebView itself so fixed HTML headers and sheets stay inside the safe area.
            viewport.setOnApplyWindowInsetsListener((v, insets) -> {
                android.graphics.Insets bars = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(bars.left, bars.top, bars.right, bars.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        setContentView(viewport);
        viewport.requestApplyInsets();
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        web.addJavascriptInterface(new Bridge(), "MathPing");
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest request) {
                return !HOME_URL.equals(request.getUrl().toString());
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                String path = r.getUrl().getPath();
                if (HOST.equals(r.getUrl().getHost()) && "https".equals(r.getUrl().getScheme()) && path != null
                        && path.matches("/[a-zA-Z0-9_./-]+") && !path.contains("..")) {
                    String mime = path.endsWith(".js") ? "application/javascript" :
                        path.endsWith(".css") ? "text/css" : path.endsWith(".ttf") ? "font/ttf" :
                        path.endsWith(".woff2") ? "font/woff2" : path.endsWith(".webp") ? "image/webp" :
                        path.endsWith(".svg") ? "image/svg+xml" : "text/html";
                    try { return new WebResourceResponse(mime, "UTF-8", getAssets().open(path.substring(1))); }
                    catch (IOException ignored) { }
                }
                return new WebResourceResponse("text/plain", "UTF-8", 404, "Missing", null, null);
            }
            @Override public void onPageFinished(WebView v, String url) {
                ready = true;
                refresh();
            }
        });
        web.loadUrl(HOME_URL);
    }
    private boolean nightMode() {
        return (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK)==Configuration.UI_MODE_NIGHT_YES;
    }
    private void applyAppearance() {
        int paper=getColor(R.color.app_paper);
        web.setBackgroundColor(paper);
        viewport.setBackgroundColor(paper);
        getWindow().setStatusBarColor(paper);
        getWindow().setNavigationBarColor(paper);
        androidx.core.view.WindowInsetsControllerCompat controller =
            androidx.core.view.WindowCompat.getInsetsController(getWindow(), viewport);
        controller.setAppearanceLightStatusBars(!nightMode());
        controller.setAppearanceLightNavigationBars(!nightMode());
        if(ready) web.evaluateJavascript("window.syncAppearance?.()",null);
    }
    @Override public void onConfigurationChanged(Configuration config) {
        super.onConfigurationChanged(config);
        applyAppearance();
    }
    private void refresh() {
        if (!ready) return;
        String command = openDaily ? "window.openDaily?.()" : "window.refreshDay?.()";
        openDaily = false;
        web.evaluateJavascript(command, null);
    }
    @Override protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        openDaily = "fr.mathping.app.DAILY".equals(intent.getAction());
        refresh();
    }
    @Override protected void onStart() {
        super.onStart();
        AppUpdates.prefs(this).registerOnSharedPreferenceChangeListener(updateChanges);
        getSystemService(ConnectivityManager.class).registerDefaultNetworkCallback(wifiChanges);
        AppUpdates.checkAsync(this,()->false,null);
    }
    @Override protected void onSaveInstanceState(Bundle state) {
        super.onSaveInstanceState(state);
        state.putBoolean("awaitingInstallPermission",awaitingInstallPermission);
    }
    @Override protected void onStop() {
        getSystemService(ConnectivityManager.class).unregisterNetworkCallback(wifiChanges);
        AppUpdates.prefs(this).unregisterOnSharedPreferenceChangeListener(updateChanges);
        super.onStop();
    }
    @Override protected void onResume() {
        super.onResume();
        if(ready) web.evaluateJavascript("window.syncAppearance?.()",null);
        refresh();
        if (awaitingInstallPermission) {
            awaitingInstallPermission=false;
            if (getPackageManager().canRequestPackageInstalls()) installUpdate();
        }
    }
    private void installUpdate() {
        String version=AppUpdates.ready(this);
        if (version.isEmpty()) return;
        try {
            if (!getPackageManager().canRequestPackageInstalls()) {
                awaitingInstallPermission=true;
                startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,Uri.parse("package:"+getPackageName())));
                return;
            }
            Uri file=UpdateFileProvider.getUriForFile(this,getPackageName()+".updates",AppUpdates.apk(this,version));
            startActivity(new Intent(Intent.ACTION_INSTALL_PACKAGE).setData(file)
                .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION));
        } catch (ActivityNotFoundException | SecurityException e) {
            awaitingInstallPermission=false;
            Toast.makeText(this,"Android ne peut pas ouvrir l’installation de la mise à jour.",Toast.LENGTH_LONG).show();
        }
    }
    @Override public void onBackPressed() {
        web.evaluateJavascript("window.goBack ? window.goBack() : false", handled -> {
            if (!"true".equals(handled)) super.onBackPressed();
        });
    }
    @Override public void onRequestPermissionsResult(int code, String[] permissions, int[] results) {
        super.onRequestPermissionsResult(code, permissions, results);
        if (code == 7) {
            boolean granted = results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED;
            Reminder.prefs(this).edit().putBoolean("enabled", granted).apply();
            Reminder.schedule(this);
            refresh();
        }
    }
    private final class Bridge {
        @JavascriptInterface public boolean prefersDark() { return nightMode(); }
        @JavascriptInterface public boolean reduceMotion() {
            return Settings.Global.getFloat(getContentResolver(),Settings.Global.ANIMATOR_DURATION_SCALE,1f)==0f;
        }
        @JavascriptInterface public boolean soundAllowed() {
            android.media.AudioManager audio=getSystemService(android.media.AudioManager.class);
            return audio!=null && audio.getRingerMode()==android.media.AudioManager.RINGER_MODE_NORMAL
                && audio.getStreamVolume(android.media.AudioManager.STREAM_MUSIC)>0;
        }
        private final SharedPreferences prefs = Reminder.prefs(MainActivity.this);
        @JavascriptInterface public String updateVersion() { return AppUpdates.ready(MainActivity.this); }
        @JavascriptInterface public void checkForUpdate() {
            AppUpdates.checkNow(MainActivity.this, status -> runOnUiThread(() -> {
                if (ready && !isDestroyed() && !isFinishing())
                    web.evaluateJavascript("window.manualUpdateFinished?.("+JSONObject.quote(status)+")",null);
            }));
        }
        @JavascriptInterface public void installReadyUpdate() { runOnUiThread(MainActivity.this::installUpdate); }
        @JavascriptInterface public String history() {
            JSONObject all = new JSONObject();
            prefs.getAll().forEach((k,v) -> {
                if (k.startsWith("day:")) {
                    try { all.put(k.substring(4), new JSONObject((String)v)); }
                    catch (org.json.JSONException ignored) { }
                }
            });
            return all.toString();
        }
        @JavascriptInterface public void begin(String day) {
            if (day.equals(LocalDate.now().toString())) prefs.edit().putBoolean("started:" + day, true).apply();
        }
        @JavascriptInterface public boolean finish(String day, String status, int attempts) {
            boolean today = LocalDate.now().toString().equals(day);
            if ((!today && !prefs.getBoolean("started:" + day, false)) || !(status.equals("solved") || status.equals("guided"))) return false;
            if (!prefs.contains("day:" + day)) {
                String entry = "{\"status\":\"" + status + "\",\"attempts\":" + Math.max(0, attempts) + "}";
                if (!prefs.edit().putString("day:" + day, entry).remove("started:" + day).commit()) return false;
            }
            if (today) {
                Reminder.cancelVisible(MainActivity.this);
                Reminder.schedule(MainActivity.this);
            }
            return true;
        }
        @JavascriptInterface public String settings() {
            return "{\"enabled\":" + prefs.getBoolean("enabled", false) + ",\"permitted\":" + Reminder.permitted(MainActivity.this)
                + ",\"hour\":" + prefs.getInt("hour", 18) + ",\"minute\":" + prefs.getInt("minute", 30) + "}";
        }
        @JavascriptInterface public void configure(boolean enable, int hour, int minute) {
            if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return;
            runOnUiThread(() -> {
                prefs.edit().putInt("hour", hour).putInt("minute", minute).apply();
                if (enable && !Reminder.permitted(MainActivity.this)) {
                    if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED
                            && (!prefs.getBoolean("asked", false) || shouldShowRequestPermissionRationale(Manifest.permission.POST_NOTIFICATIONS))) {
                        prefs.edit().putBoolean("asked", true).apply();
                        requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 7);
                        return;
                    }
                    prefs.edit().putBoolean("enabled", true).apply();
                    Reminder.schedule(MainActivity.this);
                    startActivity(new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, getPackageName()));
                    return;
                }
                prefs.edit().putBoolean("enabled", enable).apply();
                Reminder.schedule(MainActivity.this);
                refresh();
            });
        }
    }
}

