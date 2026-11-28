#!/usr/bin/env bash
# Construit le site, envoie dist/ et deploy/ au serveur, y construit l'image et (re)lance le conteneur sur
# 127.0.0.1:8085. Usage (depuis la racine du projet, dans Git Bash) :
#   DEPLOY_HOST=utilisateur@serveur DEPLOY_KEY=~/.ssh/ma-cle bash deploy/deploy.sh
# Ne touche pas au nginx du serveur (première mise en ligne : cf. deploy/LISEZMOI.md).
set -euo pipefail

: "${DEPLOY_HOST:?DEPLOY_HOST manquant (utilisateur@serveur)}"
KEY_OPTION=()
if [ -n "${DEPLOY_KEY:-}" ]; then KEY_OPTION=(-i "$DEPLOY_KEY"); fi
NAME=portail-thognard
PORT=8085

npm run build

tar czf - dist deploy | ssh "${KEY_OPTION[@]}" "$DEPLOY_HOST" "
  set -e
  mkdir -p ~/$NAME && rm -rf ~/$NAME/dist ~/$NAME/deploy
  tar xzf - -C ~/$NAME
  cd ~/$NAME
  docker build -q -t $NAME -f deploy/Dockerfile .
  docker rm -f $NAME >/dev/null 2>&1 || true
  docker run -d --name $NAME --restart unless-stopped -p 127.0.0.1:$PORT:80 $NAME
  sleep 1
  curl -fsS -o /dev/null -w 'conteneur : HTTP %{http_code}\n' http://127.0.0.1:$PORT/
"
