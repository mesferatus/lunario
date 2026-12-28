#!/usr/bin/env bash
# Duas versões falsas para conferir a atualização: a 9.0.1 é boa; a 9.0.2 não abre e o app precisa voltar sozinho.
set -euo pipefail
S=$1; T=$(mktemp -d); mkdir -p "$S"
openssl ecparam -name prime256v1 -genkey -noout | openssl pkcs8 -topk8 -nocrypt -out "$T/teste.pem"
export VITE_ATUALIZA_CHAVE=$(openssl pkey -in "$T/teste.pem" -pubout -outform DER | openssl base64 -A)
VERSAO_TESTE=9.0.1 npx vite build --outDir "$T/boa" --emptyOutDir
node scripts/pacote.mjs "$T/boa" 9.0.1 0.0.1 "$T/teste.pem" "$S/boa"
mkdir "$T/quebrada" && echo '<!doctype html><p>quebrada</p>' > "$T/quebrada/index.html"
node scripts/pacote.mjs "$T/quebrada" 9.0.2 0.0.1 "$T/teste.pem" "$S/quebrada"
echo "{\"chave\":\"$VITE_ATUALIZA_CHAVE\",\"boa\":9000001,\"quebrada\":9000002}" > "$S/teste.json"
