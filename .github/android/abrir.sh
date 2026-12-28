#!/usr/bin/env bash
# Instala o APK no emulador, usa o app por dentro do WebView, fecha, abre de novo e confere se o que foi marcado continua lá.
set -u
P=com.lunario.app; R=0
ligar() {
  local s=''; for _ in $(seq 40); do s=$(adb shell cat /proc/net/unix | tr -d '\r' | grep -o "webview_devtools_remote_[0-9]*$" | head -1); [ -n "$s" ] && break; sleep 1; done
  echo "WebView: ${s:-nenhum}"; adb forward tcp:9222 "localabstract:$s"
}
abrir() { adb shell am force-stop $P; timeout 60 adb shell am start -W -n $P/.MainActivity; sleep "${1:-10}"; ligar; }
adb install -r teste/app-debug.apk || exit 1
adb logcat -c
abrir 15; timeout 60 node .github/android/conferir.mjs primeira || R=1
timeout 40 adb exec-out screencap -p > saida/android-hoje.png
sleep 2; abrir; timeout 60 node .github/android/conferir.mjs segunda || R=1
timeout 40 adb exec-out screencap -p > saida/android-treino.png
adb shell dumpsys appwidget | grep -q WidgetHoje || { echo "FALHOU: widget não registrado"; R=1; }
adb logcat -d | grep -A8 "FATAL EXCEPTION" | grep -A8 "$P" && R=1
exit $R
