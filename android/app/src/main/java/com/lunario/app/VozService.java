package com.lunario.app;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.media.AudioAttributes;
import android.media.AudioManager;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/** Lê um texto em voz alta, trecho por trecho, mesmo com a tela apagada. O texto não sai do aparelho: quem fala é a voz do próprio Android. */
public class VozService extends Service {
    interface Ouvinte { void mudou(String que, int trecho); }

    private static final String PARAR = "com.lunario.app.PARAR_VOZ", CANAL = "voz";
    static Ouvinte ouvinte;
    static List<String> trechos = new ArrayList<>();
    static int comeco = 0;
    static float ritmo = 1f;
    static String titulo = "Lunário";

    private final Handler fio = new Handler(Looper.getMainLooper());
    private TextToSpeech voz;
    private boolean pronta = false;
    private int vez = 0;
    private AudioManager som;
    private final AudioManager.OnAudioFocusChangeListener foco = m -> { if (m < 0) encerrar("parou"); };

    static void parar(Context c) { c.stopService(new Intent(c, VozService.class)); }

    @Override public IBinder onBind(Intent i) { return null; }

    @Override public int onStartCommand(Intent i, int f, int id) {
        if (i == null || PARAR.equals(i.getAction())) { encerrar("parou"); return START_NOT_STICKY; }
        aparecer();
        if (voz == null) voz = new TextToSpeech(this, s -> fio.post(() -> {
            if (voz == null) return;
            if (s != TextToSpeech.SUCCESS) { encerrar("erro"); return; }
            int l = voz.setLanguage(new Locale("pt", "BR"));
            if (l == TextToSpeech.LANG_MISSING_DATA || l == TextToSpeech.LANG_NOT_SUPPORTED) { encerrar("semvoz"); return; }
            voz.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                @Override public void onStart(String x) { avisar(x, false); }
                @Override public void onDone(String x) { avisar(x, true); }
                @Override public void onError(String x) { avisar(x, true); }
            });
            pronta = true;
            falar();
        }));
        else if (pronta) falar();
        return START_NOT_STICKY;
    }

    /** cada trecho leva o número da leitura, para o fim de uma antiga não encerrar a nova */
    private void avisar(String x, boolean acabou) {
        String[] p = x.split(":");
        fio.post(() -> {
            if (Integer.parseInt(p[0]) != vez) return;
            int n = Integer.parseInt(p[1]);
            if (!acabou) contar("trecho", n);
            else if (n == trechos.size() - 1) encerrar("fim");
        });
    }

    private void falar() {
        vez++;
        som = (AudioManager) getSystemService(Context.AUDIO_SERVICE);
        som.requestAudioFocus(foco, AudioManager.STREAM_MUSIC, AudioManager.AUDIOFOCUS_GAIN);
        voz.stop();
        voz.setAudioAttributes(new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_MEDIA).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build());
        voz.setSpeechRate(ritmo);
        if (comeco >= trechos.size()) { encerrar("fim"); return; }
        for (int n = comeco; n < trechos.size(); n++) voz.speak(trechos.get(n), n == comeco ? TextToSpeech.QUEUE_FLUSH : TextToSpeech.QUEUE_ADD, new Bundle(), vez + ":" + n);
    }

    private void aparecer() {
        NotificationManager m = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        if (Build.VERSION.SDK_INT >= 26) m.createNotificationChannel(new NotificationChannel(CANAL, "Leitura em voz alta", NotificationManager.IMPORTANCE_LOW));
        PendingIntent parar = PendingIntent.getService(this, 2, new Intent(this, VozService.class).setAction(PARAR), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        PendingIntent abrir = PendingIntent.getActivity(this, 3, new Intent(this, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        Notification.Builder b = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(this, CANAL) : new Notification.Builder(this);
        Notification n = b.setSmallIcon(R.drawable.ic_aviso).setContentTitle("Lendo em voz alta").setContentText(titulo).setContentIntent(abrir).setOngoing(true)
            .addAction(new Notification.Action.Builder(null, "Parar", parar).build()).build();
        if (Build.VERSION.SDK_INT >= 29) startForeground(77, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
        else startForeground(77, n);
    }

    private static void contar(String que, int n) { if (ouvinte != null) ouvinte.mudou(que, n); }

    private void encerrar(String que) {
        vez++;
        contar(que, 0);
        stopSelf();
    }

    @Override public void onDestroy() {
        vez++;
        if (som != null) som.abandonAudioFocus(foco);
        if (voz != null) { voz.stop(); voz.shutdown(); voz = null; }
        super.onDestroy();
    }
}
