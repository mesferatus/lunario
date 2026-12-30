# Tira do APK só o que ninguém usa. Os nomes ficam como são, para o erro ser legível
# e porque o Capacitor acha plugins e métodos pelo nome.
-dontobfuscate
-keepattributes *Annotation*,Signature,InnerClasses,EnclosingMethod,SourceFile,LineNumberTable
-keep class com.lunario.app.** { *; }
-keep class com.getcapacitor.** { *; }
-keep class com.capacitorjs.** { *; }
-keep class org.apache.cordova.** { *; }
-keepclassmembers class * { @android.webkit.JavascriptInterface <methods>; }
