package com.lunario.app;

import android.Manifest;
import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.hardware.biometrics.BiometricManager;
import android.hardware.biometrics.BiometricPrompt;
import android.content.pm.ShortcutInfo;
import android.content.pm.ShortcutManager;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.drawable.Icon;
import android.net.Uri;
import android.os.Build;
import android.os.CancellationSignal;
import android.provider.Settings;
import android.speech.RecognizerIntent;
import android.util.Base64;
import androidx.activity.result.ActivityResult;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.view.WindowManager;
import android.webkit.WebView;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/** O que o WebView não faz sozinho: o widget, a tela acesa, a digital, esconder a tela, imprimir, ler em voz alta, ouvir e receber de outros apps. */
@CapacitorPlugin(name = "Aparelho", permissions = @Permission(alias = "microfone", strings = { Manifest.permission.RECORD_AUDIO }))
public class AparelhoPlugin extends Plugin {
    @PluginMethod
    public void telaAcesa(PluginCall call) {
        boolean liga = call.getBoolean("ligado", false);
        getActivity().runOnUiThread(() -> {
            if (liga) getActivity().getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            else getActivity().getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        });
        call.resolve();
    }

    /** recebe os próximos dias de uma vez, para o widget virar o dia sem abrir o app */
    @PluginMethod
    public void widget(PluginCall call) {
        WidgetHoje.guardar(getContext(), call.getString("dias", "{}"));
        call.resolve();
    }

    private boolean temDigitalAqui() {
        if (Build.VERSION.SDK_INT >= 30) return getContext().getSystemService(BiometricManager.class).canAuthenticate(BiometricManager.Authenticators.BIOMETRIC_WEAK) == BiometricManager.BIOMETRIC_SUCCESS;
        if (Build.VERSION.SDK_INT == 29) return getContext().getSystemService(BiometricManager.class).canAuthenticate() == BiometricManager.BIOMETRIC_SUCCESS;
        return Build.VERSION.SDK_INT == 28 && getContext().getPackageManager().hasSystemFeature(PackageManager.FEATURE_FINGERPRINT);
    }

    @PluginMethod
    public void temDigital(PluginCall call) {
        JSObject r = new JSObject();
        r.put("tem", temDigitalAqui());
        call.resolve(r);
    }

    @PluginMethod
    public void digital(PluginCall call) {
        if (Build.VERSION.SDK_INT < 28 || !temDigitalAqui()) { responder(call, false); return; }
        getActivity().runOnUiThread(() -> {
            BiometricPrompt.Builder b = new BiometricPrompt.Builder(getContext()).setTitle("Abrir o Lunário")
                .setNegativeButton("Usar a senha", getContext().getMainExecutor(), (d, w) -> responder(call, false));
            b.build().authenticate(new CancellationSignal(), getContext().getMainExecutor(), new BiometricPrompt.AuthenticationCallback() {
                @Override public void onAuthenticationSucceeded(BiometricPrompt.AuthenticationResult r) { responder(call, true); }
                @Override public void onAuthenticationError(int codigo, CharSequence texto) { responder(call, false); }
            });
        });
    }

    private void responder(PluginCall call, boolean ok) {
        JSObject r = new JSObject();
        r.put("ok", ok);
        call.resolve(r);
    }

    /** some da lista de apps recentes e bloqueia prints enquanto há algo protegido na tela */
    @PluginMethod
    public void esconder(PluginCall call) {
        boolean liga = call.getBoolean("ligado", false);
        getActivity().runOnUiThread(() -> {
            if (liga) getActivity().getWindow().addFlags(WindowManager.LayoutParams.FLAG_SECURE);
            else getActivity().getWindow().clearFlags(WindowManager.LayoutParams.FLAG_SECURE);
        });
        call.resolve();
    }

    /** a tela de impressão do Android, que também salva em PDF */
    @PluginMethod
    public void imprimir(PluginCall call) {
        String nome = call.getString("nome", "Lunário");
        getActivity().runOnUiThread(() -> {
            WebView w = getBridge().getWebView();
            PrintManager p = (PrintManager) getActivity().getSystemService(Context.PRINT_SERVICE);
            p.print(nome, w.createPrintDocumentAdapter(nome), new PrintAttributes.Builder().build());
            call.resolve();
        });
    }

    // ---------- voz ----------
    @PluginMethod
    public void falar(PluginCall call) {
        List<String> xs = new ArrayList<>();
        JSArray a = call.getArray("trechos", new JSArray());
        for (int i = 0; i < a.length(); i++) xs.add(a.optString(i));
        VozService.trechos = xs;
        VozService.comeco = Math.max(0, call.getInt("de", 0));
        VozService.ritmo = call.getFloat("ritmo", 1f);
        VozService.titulo = call.getString("titulo", "Lunário");
        VozService.ouvinte = (que, n) -> notifyListeners("voz", new JSObject().put("que", que).put("trecho", n));
        Intent i = new Intent(getContext(), VozService.class);
        try {
            if (Build.VERSION.SDK_INT >= 26) getContext().startForegroundService(i);
            else getContext().startService(i);
            call.resolve();
        } catch (RuntimeException e) {
            call.reject("não deu para começar a leitura");
        }
    }

    @PluginMethod
    public void calar(PluginCall call) {
        VozService.parar(getContext());
        call.resolve();
    }

    private Escuta escuta;

    /** ouve uma frase dentro do app. O som vai direto para o serviço de voz do aparelho: o app só recebe o texto */
    @PluginMethod
    public void escutar(PluginCall call) {
        if (getPermissionState("microfone") == PermissionState.GRANTED) comecarEscuta(call);
        else requestPermissionForAlias("microfone", call, "liberouMicrofone");
    }

    @PermissionCallback
    private void liberouMicrofone(PluginCall call) {
        if (getPermissionState("microfone") == PermissionState.GRANTED) comecarEscuta(call);
        else call.reject("negado");
    }

    private void comecarEscuta(PluginCall call) {
        if (escuta == null) escuta = new Escuta(getContext(), (que, texto, nivel) -> notifyListeners("fala", new JSObject().put("que", que).put("texto", texto).put("nivel", nivel)));
        escuta.comecar();
        call.resolve();
    }

    @PluginMethod
    public void encerrarEscuta(PluginCall call) {
        if (escuta != null) escuta.encerrar();
        call.resolve();
    }

    @PluginMethod
    public void cancelarEscuta(PluginCall call) {
        if (escuta != null) escuta.cancelar();
        call.resolve();
    }

    /** sair do app no meio solta o microfone na hora */
    @Override
    protected void handleOnStop() {
        super.handleOnStop();
        if (escuta == null) return;
        escuta.cancelar();
        notifyListeners("fala", new JSObject().put("que", "saiu").put("texto", "").put("nivel", 0));
    }

    /** a tela do Android onde se liberam as permissões do Lunário */
    @PluginMethod
    public void abrirPermissoes(PluginCall call) {
        getActivity().startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.fromParts("package", getContext().getPackageName(), null)));
        call.resolve();
    }

    /** a janela de ditado do próprio Android: fica de reserva para quando nenhum serviço atende dentro do app */
    @PluginMethod
    public void ouvir(PluginCall call) {
        Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
            .putExtra(RecognizerIntent.EXTRA_LANGUAGE, "pt-BR").putExtra(RecognizerIntent.EXTRA_PROMPT, call.getString("dica", "Pode falar"));
        try {
            startActivityForResult(call, i, "ouviu");
        } catch (RuntimeException e) {
            call.reject("sem ditado neste aparelho");
        }
    }

    @ActivityCallback
    private void ouviu(PluginCall call, ActivityResult r) {
        if (call == null) return;
        ArrayList<String> xs = r.getResultCode() == Activity.RESULT_OK && r.getData() != null ? r.getData().getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS) : null;
        call.resolve(new JSObject().put("texto", xs == null || xs.isEmpty() ? "" : xs.get(0)));
    }

    // ---------- o que chega de fora: widget tocado ou algo compartilhado ----------
    private JSObject chegou;

    @Override
    public void load() {
        Intent i = getActivity().getIntent();
        // reaberto pela lista de recentes, o Android repete a entrada antiga
        if (i != null && (i.getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) == 0) receber(i);
    }

    @Override
    protected void handleOnNewIntent(Intent i) {
        super.handleOnNewIntent(i);
        receber(i);
    }

    private void receber(Intent i) {
        JSObject r = new JSObject();
        String ir = i.getStringExtra("lunario_ir");
        if (ir != null) r.put("ir", ir);
        else if (Intent.ACTION_SEND.equals(i.getAction())) {
            CharSequence t = i.getCharSequenceExtra(Intent.EXTRA_TEXT);
            String assunto = i.getStringExtra(Intent.EXTRA_SUBJECT);
            if (t != null) r.put("texto", t.toString());
            if (assunto != null) r.put("titulo", assunto);
            if (i.getType() != null && i.getType().startsWith("image/")) {
                String f = foto(i.getParcelableExtra(Intent.EXTRA_STREAM));
                if (f != null) r.put("foto", f);
            }
        }
        if (r.length() == 0) return;
        chegou = r;
        notifyListeners("entrada", new JSObject());
    }

    /** a imagem já diminuída, para não encher o aparelho */
    private String foto(Uri u) {
        if (u == null || !"content".equals(u.getScheme())) return null;
        try {
            BitmapFactory.Options o = new BitmapFactory.Options();
            o.inJustDecodeBounds = true;
            try (InputStream f = getContext().getContentResolver().openInputStream(u)) { BitmapFactory.decodeStream(f, null, o); }
            if (o.outWidth <= 0) return null;
            o.inSampleSize = 1;
            while (Math.max(o.outWidth, o.outHeight) / o.inSampleSize > 2000) o.inSampleSize *= 2;
            o.inJustDecodeBounds = false;
            Bitmap b;
            try (InputStream f = getContext().getContentResolver().openInputStream(u)) { b = BitmapFactory.decodeStream(f, null, o); }
            if (b == null) return null;
            ByteArrayOutputStream s = new ByteArrayOutputStream();
            b.compress(Bitmap.CompressFormat.JPEG, 84, s);
            return "data:image/jpeg;base64," + Base64.encodeToString(s.toByteArray(), Base64.NO_WRAP);
        } catch (Exception | OutOfMemoryError e) {
            return null;
        }
    }

    /** entrega uma vez só */
    @PluginMethod
    public void entrada(PluginCall call) {
        JSObject r = chegou == null ? new JSObject() : chegou;
        chegou = null;
        call.resolve(r);
    }

    // ---------- atalho com o ícone do tema ----------
    /** cria na tela inicial um atalho com o desenho recebido; se ele já existe, só troca o desenho */
    @PluginMethod
    public void atalho(PluginCall call) {
        JSObject r = new JSObject();
        if (Build.VERSION.SDK_INT < 26) { call.resolve(r.put("ok", false)); return; }
        ShortcutManager m = getContext().getSystemService(ShortcutManager.class);
        String png = call.getString("png", "");
        byte[] d = Base64.decode(png.substring(png.indexOf(',') + 1), Base64.DEFAULT);
        Bitmap b = BitmapFactory.decodeByteArray(d, 0, d.length);
        if (b == null) { call.reject("desenho inválido"); return; }
        ShortcutInfo s = new ShortcutInfo.Builder(getContext(), "lunario-tema").setShortLabel("Lunário").setIcon(Icon.createWithAdaptiveBitmap(b))
            .setIntent(new Intent(getContext(), MainActivity.class).setAction(Intent.ACTION_MAIN)).build();
        boolean tem = false;
        for (ShortcutInfo x : m.getPinnedShortcuts()) if (x.getId().equals("lunario-tema")) tem = true;
        r.put("tem", tem);
        if (tem) r.put("ok", m.updateShortcuts(Collections.singletonList(s)));
        else if (call.getBoolean("so", false)) r.put("ok", false);
        else r.put("ok", m.isRequestPinShortcutSupported() && m.requestPinShortcut(s, null));
        call.resolve(r);
    }
}
