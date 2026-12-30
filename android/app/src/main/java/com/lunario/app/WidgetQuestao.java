package com.lunario.app;

/** Mostra a próxima questão de prova. */
public class WidgetQuestao extends WidgetHoje {
    @Override String parte() { return "questao"; }
    @Override String tela() { return "ita/provas"; }
    @Override int numero() { return 3; }
}
