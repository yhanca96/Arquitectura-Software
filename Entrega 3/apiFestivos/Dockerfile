# Imagen base de Node.js
FROM node:lts-alpine
WORKDIR /usr/src/app
# Dependencias (se aprovecha la caché de capas)
COPY package*.json ./
RUN npm ci --omit=dev
# Código fuente
COPY . .
# La API escucha en el 3030 (ver app.js)
EXPOSE 3030
CMD ["node", "app.js"]
