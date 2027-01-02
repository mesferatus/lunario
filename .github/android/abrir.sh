#!/usr/bin/env bash
# Instala o APK no emulador, usa o app por dentro do WebView, fecha, abre, atualiza sozinho e volta da versão que não abre,
# conferindo a cada passo se o que foi marcado continua lá.
set -u
P=com.lunario.app; R=0
# neste emulador só o Lunário abre a porta de inspeção; procurar pelo número do processo às vezes não a achava, mesmo aberta
ligar() {
  s=''; for _ in $(seq 20); do s=$(adb shell cat /proc/net/unix | tr -d '\r' | grep -o "webview_devtools_remote_[0-9]*" | tail -1); [ -n "$s" ] && break; sleep 1; done
  echo "WebView: ${s:-nenhum} (processo $(adb shell pidof $P | tr -d '\r'))"; [ -n "$s" ] || quem; adb forward tcp:9222 "localabstract:$s"
}
# por que o app não está de pé: o que o Android anotou sobre ele
quem() { echo "processo: $(adb shell pidof $P)"; adb logcat -d | grep "$P" | grep -E "ActivityManager|died|Killing|ANR|crash|lowmemory" | tail -15; }
# O emulador novo atualiza os serviços do Google durante o teste, e o Android fecha junto quem está usando algo deles.
# Só nesse caso, escrito pelo próprio Android, abre de novo uma vez e avisa; qualquer outra queda continua sendo falha.
sair_e_voltar() {
  [ -n "$s" ] && return; echo "portas abertas:"; adb shell cat /proc/net/unix | tr -d '\r' | grep devtools
  adb shell input keyevent KEYCODE_BACK; sleep 2; timeout 60 adb shell am start -W -n $P/.MainActivity; sleep "$1"; ligar
}
abrir() {
  adb shell am force-stop $P; timeout 60 adb shell am start -W -n $P/.MainActivity; local pid; pid=$(adb shell pidof $P | tr -d '\r'); sleep "${1:-10}"
  if [ -z "$(adb shell pidof $P | tr -d '\r')" ] && [ -n "$pid" ] && adb logcat -d | grep "Killing $pid:$P" | grep -q "depends on provider com.google.android.gms/"; then
    echo "AVISO: o Android fechou o app junto com os serviços do Google; abrindo de novo"; timeout 60 adb shell am start -W -n $P/.MainActivity; sleep "${1:-10}"
  fi
  ligar
  # às vezes o app abre inteiro, mas o emulador não cria a porta de inspeção do WebView: sem ela não há como conferir
  if [ -z "$s" ] && [ -n "$(adb shell pidof $P | tr -d '\r')" ]; then echo "AVISO: app aberto sem porta de inspeção; abrindo de novo"; adb shell am force-stop $P; timeout 60 adb shell am start -W -n $P/.MainActivity; sleep "${1:-10}"; ligar; fi
  # terceira chance: sair e voltar, que recria a tela sem matar o processo
  sair_e_voltar "${1:-10}"
}
# a mesma queda pode vir no meio da conferência: só quando o Android escreveu que foi ela, abre e confere mais uma vez
conferir() {
  local antes; antes=$(adb shell pidof $P | tr -d '\r'); timeout 90 node .github/android/conferir.mjs "$@" && return
  if [ -n "$antes" ] && adb logcat -d | grep "Killing $antes:$P" | grep -q "depends on provider com.google.android.gms/"; then
    echo "AVISO: o Android fechou o app no meio de '$1', junto com os serviços do Google; conferindo de novo"; abrir; timeout 90 node .github/android/conferir.mjs "$@" && return
  fi
  echo "FALHOU: $*"; quem; R=1
}
servir() { [ -n "${S:-}" ] && kill "$S"; (cd "teste/$1" && exec python3 -m http.server 8123 >/dev/null 2>&1) & S=$!; sleep 1; }
adb install -r teste/app-debug.apk || exit 1
# a janela de permissão do Android não é clicável daqui
adb shell pm grant $P android.permission.RECORD_AUDIO
adb logcat -c
abrir 15; conferir primeira
timeout 40 adb exec-out screencap -p > saida/android-hoje.png
sleep 2; abrir; conferir segunda
timeout 40 adb exec-out screencap -p > saida/android-treino.png
adb shell dumpsys appwidget | grep -q WidgetHoje || { echo "FALHOU: widget não registrado"; R=1; }
for w in WidgetTreino WidgetQuestao WidgetLua; do adb shell dumpsys appwidget | grep -q $w || { echo "FALHOU: $w não registrado"; R=1; }; done
echo "== texto de outro app, toque no widget e leitura em voz alta"
adb shell am start -W -n $P/.MainActivity -a android.intent.action.SEND -t text/plain --es android.intent.extra.TEXT Pilha; conferir entrada
adb shell am start -W -n $P/.MainActivity --es lunario_ir treino/cardio; conferir widget
echo "== celular e computador iguais, pela rede"
node teste/par.cjs & PC=$!; sleep 2; abrir; conferir par "$(cat teste/codigo.txt)"; kill "$PC"
grep -q '"feita"' teste/recebido.json || { echo "FALHOU: o computador não recebeu a pendência marcada"; R=1; }
timeout 40 adb exec-out screencap -p > saida/android-par.png
echo "== atualização sozinha: baixa com o app aberto e troca quando ele sai da tela"
servir boa; abrir; conferir pronta 9000001
timeout 40 adb exec-out screencap -p > saida/android-versao-pronta.png
adb shell input keyevent KEYCODE_HOME; sleep 28; adb shell am start -W -n $P/.MainActivity; sleep 8; ligar; sair_e_voltar 10; conferir versao 9.0.1
abrir; conferir versao 9.0.1
echo "== versão que não abre"
servir quebrada; abrir; conferir pronta 9000002
adb shell input keyevent KEYCODE_HOME; sleep 28
for _ in 1 2 3 4; do adb shell am force-stop $P; timeout 60 adb shell am start -W -n $P/.MainActivity; sleep 6; done
abrir; conferir versao "$(node -p "require('./package.json').version")"
kill "$S"; adb logcat -d > saida/log.txt
grep -A8 "FATAL EXCEPTION" saida/log.txt | grep -A8 "$P" && R=1
exit $R
