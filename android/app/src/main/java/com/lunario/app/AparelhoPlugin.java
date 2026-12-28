package com.lunario.app;

import android.content.Context;
import android.content.pm.PackageManager;
import android.hardware.biometrics.BiometricManager;
import android.hardware.biometrics.BiometricPrompt;
import android.os.Build;
import android.os.CancellationSignal;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.view.WindowManager;
import android.webkit.WebView;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** O que o WebView não faz sozinho: o widget, a tela acesa, a digital, esconder a tela e imprimir. */
@CapacitorPlugin(name = "Aparelho")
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
}
