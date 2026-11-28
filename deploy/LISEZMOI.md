# Déploiement

Le site tourne dans un conteneur nginx publié sur `127.0.0.1:8085` ; le nginx du serveur fait le frontal HTTPS.
Adresse canonique : https://thognard.net ; https://www.thognard.net y redirige (301).

## Mises à jour

```sh
DEPLOY_HOST=utilisateur@serveur DEPLOY_KEY=~/.ssh/ma-cle bash deploy/deploy.sh
```

## Première mise en ligne

1. DNS : enregistrements **A** de `thognard.net` et `www.thognard.net` vers l'IP du serveur, et aucun AAAA qui
   pointerait ailleurs (sinon les visiteurs en IPv6 n'arrivent pas sur le serveur et certbot peut échouer).
2. Lancer `deploy/deploy.sh` (ci-dessus).
3. Sur le serveur :

   ```sh
   sudo cp ~/portail-thognard/deploy/nginx-site.conf /etc/nginx/sites-available/thognard.net
   sudo ln -s /etc/nginx/sites-available/thognard.net /etc/nginx/sites-enabled/
   sudo nginx -t && sudo systemctl reload nginx
   sudo certbot --nginx -d thognard.net -d www.thognard.net
   ```

   certbot traite les deux blocs `server` séparément : celui de www passe en 443 en gardant sa redirection.
   Vérifier : `curl -sI https://www.thognard.net/` doit répondre 301 vers `https://thognard.net/`.
