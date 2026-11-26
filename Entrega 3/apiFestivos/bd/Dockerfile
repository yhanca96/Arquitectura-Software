FROM mongo:latest
# Los scripts .js de este directorio se ejecutan al crear el contenedor por primera vez
COPY BDFestivos.mjs /docker-entrypoint-initdb.d/BDFestivos.js
# "use festivos;" solo funciona en el shell interactivo; en scripts se usa getSiblingDB
RUN sed -i "s/^use festivos;/db = db.getSiblingDB('festivos');/" /docker-entrypoint-initdb.d/BDFestivos.js
