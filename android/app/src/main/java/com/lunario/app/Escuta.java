package com.lunario.app;

import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ResolveInfo;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;
import android.speech.RecognitionListener;
import android.speech.RecognitionService;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import java.util.ArrayList;
import java.util.List;

/**
 * Ouve uma frase por vez e devolve o texto. Quem transcreve é um serviço de voz do aparelho.
 * Cada marca traz o seu, e nem todos falam português ou aceitam outros apps: se um recusa, tenta o próximo.
 * Tudo aqui roda no fio principal, como o Android exige.
 */
class Escuta {
    interface Ouvinte { void mudou(String que, String texto, double nivel); }

    private static final String[] PREFERIDOS = { "com.google.android.googlequicksearchbox", "com.google.android.tts" };
    private final Handler fio = new Handler(Looper.getMainLooper());
    private final Context app;
    private final Ouvinte ouvinte;
    private final List<ComponentName> servicos = new ArrayList<>();
    private SpeechRecognizer voz;
    private int qual = 0, vez = 0;
    private boolean ouvindo = false, semRede = false, repetiu = false;
    private String parte = "";

    Escuta(Context c, Ouvinte o) { app = c.getApplicationContext(); ouvinte = o; }

    private void procurar() {
        servicos.clear();
        List<ComponentName> ha = new ArrayList<>();
        for (ResolveInfo r : app.getPackageManager().queryIntentServices(new Intent(RecognitionService.SERVICE_INTERFACE), 0))
            if (r.serviceInfo != null && r.serviceInfo.exported) ha.add(new ComponentName(r.serviceInfo.packageName, r.serviceInfo.name));
        for (String p : PREFERIDOS) for (ComponentName c : ha) if (c.getPackageName().equals(p)) servicos.add(c);
        String padrao = Settings.Secure.getString(app.getContentResolver(), "voice_recognition_service");
        ComponentName d = padrao == null ? null : ComponentName.unflattenFromString(padrao);
        if (d != null && !servicos.contains(d)) servicos.add(d);
        for (ComponentName c : ha) if (!servicos.contains(c)) servicos.add(c);
    }

    void comecar() {
        fio.post(() -> {
            soltar();
            if (servicos.isEmpty()) procurar();
            semRede = false;
            repetiu = false;
            abrir();
        });
    }

    /** a pessoa terminou de falar: o serviço fecha a frase e ainda manda o texto */
    void encerrar() { fio.post(() -> { if (voz != null && ouvindo) voz.stopListening(); }); }

    void cancelar() { fio.post(this::soltar); }

    private void soltar() {
        vez++;
        ouvindo = false;
        if (voz == null) return;
        try { voz.cancel(); voz.destroy(); } catch (RuntimeException e) { /* o serviço já tinha caído */ }
        voz = null;
    }

    private void abrir() {
        soltar();
        if (qual >= servicos.size()) {
            qual = 0;
            ouvinte.mudou("erro", semRede ? "rede" : "servico", 0);
            return;
        }
        int minha = vez;
        parte = "";
        try {
            voz = SpeechRecognizer.createSpeechRecognizer(app, servicos.get(qual));
            voz.setRecognitionListener(new Fala(minha));
            voz.startListening(new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH)
                .putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
                .putExtra(RecognizerIntent.EXTRA_LANGUAGE, "pt-BR")
                .putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, app.getPackageName())
                .putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true)
                .putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1));
            // há serviço que aceita o pedido e nunca responde
            fio.postDelayed(() -> { if (minha == vez && !ouvindo) proximo(); }, 6000);
        } catch (RuntimeException e) {
            proximo();
        }
    }

    private void proximo() {
        qual++;
        repetiu = false;
        abrir();
    }

    private static String primeiro(Bundle b) {
        ArrayList<String> xs = b == null ? null : b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
        return xs == null || xs.isEmpty() || xs.get(0) == null ? "" : xs.get(0);
    }

    private class Fala implements RecognitionListener {
        private final int minha;
        Fala(int v) { minha = v; }

        @Override public void onReadyForSpeech(Bundle b) {
            if (minha != vez) return;
            ouvindo = true;
            ouvinte.mudou("pronto", "", 0);
        }
        @Override public void onBeginningOfSpeech() { if (minha == vez) ouvindo = true; }
        @Override public void onRmsChanged(float db) { if (minha == vez) ouvinte.mudou("nivel", "", Math.max(0, Math.min(1, (db + 2) / 12.0))); }
        @Override public void onBufferReceived(byte[] b) { }
        @Override public void onEndOfSpeech() { }
        @Override public void onEvent(int e, Bundle b) { }

        @Override public void onPartialResults(Bundle b) {
            if (minha != vez) return;
            String t = primeiro(b);
            if (t.isEmpty()) return;
            parte = t;
            ouvinte.mudou("parte", t, 0);
        }

        @Override public void onResults(Bundle b) { if (minha == vez) fechar(primeiro(b)); }

        private void fechar(String t) {
            String tudo = t.isEmpty() ? parte : t;
            soltar();
            ouvinte.mudou("texto", tudo, 0);
        }

        @Override public void onError(int e) {
            if (minha != vez) return;
            // já tinha entendido algo, ou foi só silêncio: a frase acaba aqui, sem erro
            if (!parte.isEmpty() || e == SpeechRecognizer.ERROR_NO_MATCH || e == SpeechRecognizer.ERROR_SPEECH_TIMEOUT) { fechar(""); return; }
            if (e == SpeechRecognizer.ERROR_AUDIO) { soltar(); ouvinte.mudou("erro", "ocupado", 0); return; }
            if (e == SpeechRecognizer.ERROR_RECOGNIZER_BUSY && !repetiu) {
                repetiu = true;
                soltar();
                int agora = vez;
                fio.postDelayed(() -> { if (agora == vez) abrir(); }, 500);
                return;
            }
            if (e == SpeechRecognizer.ERROR_NETWORK || e == SpeechRecognizer.ERROR_NETWORK_TIMEOUT || e == SpeechRecognizer.ERROR_SERVER) semRede = true;
            proximo();
        }
    }
}
