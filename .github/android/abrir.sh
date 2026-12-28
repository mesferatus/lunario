#!/usr/bin/env bash
# Instala o APK no emulador, usa o app por dentro do WebView, fecha, abre, atualiza sozinho e volta da versão que não abre,
# conferindo a cada passo se o que foi marcado continua lá.
set -u
P=com.lunario.app; R=0
ligar() {
  local s=''; for _ in $(seq 40); do s=$(adb shell cat /proc/net/unix | tr -d '\r' | grep -o "webview_devtools_remote_$(adb shell pidof $P | tr -d '\r')$" | head -1); [ -n "$s" ] && break; sleep 1; done
  echo "WebView: ${s:-nenhum}"; adb forward tcp:9222 "localabstract:$s"
}
abrir() { adb shell am force-stop $P; timeout 60 adb shell am start -W -n $P/.MainActivity; sleep "${1:-10}"; ligar; }
conferir() { timeout 90 node .github/android/conferir.mjs "$@" || { echo "FALHOU: $*"; R=1; }; }
servir() { [ -n "${S:-}" ] && kill "$S"; (cd "teste/$1" && exec python3 -m http.server 8123 >/dev/null 2>&1) & S=$!; sleep 1; }
adb install -r teste/app-debug.apk || exit 1
adb logcat -c
abrir 15; conferir primeira
timeout 40 adb exec-out screencap -p > saida/android-hoje.png
sleep 2; abrir; conferir segunda
timeout 40 adb exec-out screencap -p > saida/android-treino.png
adb shell dumpsys appwidget | grep -q WidgetHoje || { echo "FALHOU: widget não registrado"; R=1; }
echo "== atualização sozinha: baixa com o app aberto e troca quando ele sai da tela"
servir boa; abrir; conferir pronta 9000001
timeout 40 adb exec-out screencap -p > saida/android-versao-pronta.png
adb shell input keyevent KEYCODE_HOME; sleep 28; adb shell am start -W -n $P/.MainActivity; sleep 8; ligar; conferir versao 9.0.1
abrir; conferir versao 9.0.1
echo "== versão que não abre"
servir quebrada; abrir; conferir pronta 9000002
adb shell input keyevent KEYCODE_HOME; sleep 28
for _ in 1 2 3 4; do adb shell am force-stop $P; adb shell am start -W -n $P/.MainActivity; sleep 5; done
abrir; conferir versao "$(node -p "require('./package.json').version")"
kill "$S"
adb logcat -d | grep -A8 "FATAL EXCEPTION" | grep -A8 "$P" && R=1
exit $R
