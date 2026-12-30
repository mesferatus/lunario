package com.lunario.app;

/** Mostra o treino do dia. */
public class WidgetTreino extends WidgetHoje {
    @Override String parte() { return "treino"; }
    @Override String tela() { return "treino"; }
    @Override int numero() { return 2; }
}
