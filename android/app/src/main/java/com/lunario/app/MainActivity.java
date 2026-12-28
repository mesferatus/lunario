package com.lunario.app;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle saved) {
        VersaoPlugin.conferir(this); // antes de o Capacitor escolher de onde abrir
        registerPlugin(VersaoPlugin.class);
        registerPlugin(AparelhoPlugin.class);
        registerPlugin(RedePlugin.class);
        super.onCreate(saved);
    }
}
