# nginx sert dist/ (produit par `npm run build`) tel quel. Construit depuis la racine du projet :
#   docker build -t portail-thognard -f deploy/Dockerfile .
FROM nginx:alpine
COPY deploy/nginx-container.conf /etc/nginx/conf.d/default.conf
COPY deploy/security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY dist/ /usr/share/nginx/html/
EXPOSE 80
