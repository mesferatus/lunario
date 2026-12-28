package com.lunario.app;

import android.util.Base64;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.IOException;
import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;

/** Conversa com o Lunário do computador no Wi-Fi de casa. Só passam bytes já cifrados pela tela. */
@CapacitorPlugin(name = "Rede")
public class RedePlugin extends Plugin {
    private static final int MAIOR = 48 * 1024 * 1024;
    private final ConcurrentHashMap<Integer, Socket> abertas = new ConcurrentHashMap<>();
    private final AtomicInteger proxima = new AtomicInteger();

    /** só endereços de rede local: o app não fala com ninguém de fora por aqui */
    private static InetAddress perto(String ip) throws IOException {
        if (ip == null || !ip.matches("\\d{1,3}(\\.\\d{1,3}){3}")) throw new IOException("endereco");
        InetAddress a = InetAddress.getByName(ip);
        if (!a.isSiteLocalAddress() && !a.isLinkLocalAddress() && !a.isLoopbackAddress()) throw new IOException("fora da rede local");
        return a;
    }

    private static void fechar(Socket s) {
        if (s != null) try { s.close(); } catch (IOException e) { /* já fechou */ }
    }

    @PluginMethod
    public void conectar(PluginCall call) {
        new Thread(() -> {
            Socket s = new Socket();
            try {
                s.connect(new InetSocketAddress(perto(call.getString("ip")), call.getInt("porta", 0)), 4000);
                s.setSoTimeout(40000);
                byte[] desafio = new byte[16];
                new DataInputStream(s.getInputStream()).readFully(desafio);
                int n = proxima.incrementAndGet();
                abertas.put(n, s);
                JSObject r = new JSObject();
                r.put("n", n);
                r.put("desafio", Base64.encodeToString(desafio, Base64.NO_WRAP));
                call.resolve(r);
            } catch (Exception e) {
                fechar(s);
                call.reject("sem conexao");
            }
        }).start();
    }

    @PluginMethod
    public void trocar(PluginCall call) {
        Socket s = abertas.remove(call.getInt("n", 0));
        if (s == null) { call.reject("sem conexao"); return; }
        new Thread(() -> {
            try {
                byte[] b = Base64.decode(call.getString("corpo", ""), Base64.NO_WRAP);
                DataOutputStream o = new DataOutputStream(s.getOutputStream());
                o.writeInt(b.length);
                o.write(b);
                o.flush();
                DataInputStream i = new DataInputStream(s.getInputStream());
                int n = i.readInt();
                if (n <= 0 || n > MAIOR) throw new IOException("tamanho");
                byte[] v = new byte[n];
                i.readFully(v);
                JSObject r = new JSObject();
                r.put("corpo", Base64.encodeToString(v, Base64.NO_WRAP));
                call.resolve(r);
            } catch (Exception | OutOfMemoryError e) {
                call.reject("a conversa caiu");
            } finally {
                fechar(s);
            }
        }).start();
    }

    /** pergunta na rede quem é o par: serve quando o roteador muda o endereço do computador */
    @PluginMethod
    public void achar(PluginCall call) {
        new Thread(() -> {
            JSObject r = new JSObject();
            try (DatagramSocket s = new DatagramSocket()) {
                byte[] id = Base64.decode(call.getString("id", ""), Base64.NO_WRAP), ola = new byte[16], aqui = new byte[16];
                if (id.length != 8) throw new IOException("id");
                System.arraycopy("LUNARIO?".getBytes(StandardCharsets.US_ASCII), 0, ola, 0, 8);
                System.arraycopy("LUNARIO!".getBytes(StandardCharsets.US_ASCII), 0, aqui, 0, 8);
                System.arraycopy(id, 0, ola, 8, 8);
                System.arraycopy(id, 0, aqui, 8, 8);
                s.setBroadcast(true);
                s.setSoTimeout(900);
                for (int i = 0; i < 3 && !r.has("ip"); i++) {
                    s.send(new DatagramPacket(ola, 16, InetAddress.getByName("255.255.255.255"), call.getInt("porta", 0)));
                    try {
                        DatagramPacket p = new DatagramPacket(new byte[32], 32);
                        s.receive(p);
                        if (p.getLength() == 16 && Arrays.equals(Arrays.copyOf(p.getData(), 16), aqui)) r.put("ip", p.getAddress().getHostAddress());
                    } catch (IOException e) { /* ninguém respondeu: pergunta de novo */ }
                }
            } catch (Exception e) { /* sem rede */ }
            call.resolve(r);
        }).start();
    }
}
