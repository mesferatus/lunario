package com.lunario.app;

import android.view.WindowManager;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** O que o WebView não faz sozinho: o widget e a tela acesa durante o foco. */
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
}
