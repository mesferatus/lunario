package com.lunario.app;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.widget.RemoteViews;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import org.json.JSONException;
import org.json.JSONObject;

/** Widget da tela inicial com o que falta hoje. O app manda os próximos dias e aqui só se escolhe o de hoje. Os outros widgets herdam deste e mudam a parte mostrada. */
public class WidgetHoje extends AppWidgetProvider {
    /** a parte do dia que este widget mostra, a tela que abre e o convite de quando ainda não há nada */
    String parte() { return ""; }
    String tela() { return "hoje"; }
    int numero() { return 1; }

    static void guardar(Context c, String dias) {
        c.getSharedPreferences("widget", Context.MODE_PRIVATE).edit().putString("dias", dias).apply();
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        for (WidgetHoje w : new WidgetHoje[] { new WidgetHoje(), new WidgetTreino(), new WidgetQuestao(), new WidgetLua() }) w.desenhar(c, m, m.getAppWidgetIds(new ComponentName(c, w.getClass())));
    }

    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        desenhar(c, m, ids);
    }

    private void desenhar(Context c, AppWidgetManager m, int[] ids) {
        if (ids.length == 0) return;
        String titulo = "Lunário", linhas = "Toque para abrir", ir = tela();
        try {
            String hoje = new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date());
            JSONObject d = new JSONObject(c.getSharedPreferences("widget", Context.MODE_PRIVATE).getString("dias", "{}")).optJSONObject(hoje);
            if (d != null && !parte().isEmpty()) d = d.optJSONObject(parte());
            if (d != null) {
                titulo = d.optString("titulo", titulo);
                linhas = d.optString("linhas", linhas);
                ir = d.optString("ir", ir);
            }
        } catch (JSONException e) {
            // guardado estragado: mostra o convite para abrir o app
        }
        Intent i = new Intent(c, MainActivity.class).setAction("com.lunario.app.WIDGET").putExtra("lunario_ir", ir).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent abrir = PendingIntent.getActivity(c, 10 + numero(), i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        for (int id : ids) {
            RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_hoje);
            v.setTextViewText(R.id.w_titulo, titulo);
            v.setTextViewText(R.id.w_linhas, linhas);
            v.setOnClickPendingIntent(R.id.w_tudo, abrir);
            m.updateAppWidget(id, v);
        }
    }
}
