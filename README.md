# Taller 4 – Contenerización (Festivos + Calendario)

## Opción A: paso a paso (como en el taller)
Ejecutar desde la raíz del repositorio (Arquitectura-Software):

```bash
docker network create redcalendario

# --- apiFestivos (Express + Mongo) ---
docker build -t bdfestivos "./Entrega 3/apiFestivos/bd"
docker run -d --name dockerbdfestivos --network redcalendario -p 27018:27017 bdfestivos

docker build -t apifestivos "./Entrega 3/apiFestivos"
docker run -d --name dockerapifestivos --network redcalendario -e BD_SERVIDOR=dockerbdfestivos -p 3030:3030 apifestivos

# --- apicalendario (Spring Boot + Postgres) ---
docker build -t bdcalendario "./Entrega 4/apicalendario/bd"
docker run -d --name dockerbdcalendario --network redcalendario -e POSTGRES_PASSWORD=sa -p 5432:5432 bdcalendario

docker build -t apicalendario "./Entrega 4/apicalendario"
docker run -d --name dockerapicalendario --network redcalendario \
  -e SPRING_DATASOURCE_URL=jdbc:postgresql://dockerbdcalendario:5432/calendariolaboral \
  -e FESTIVOS_URL=http://dockerapifestivos:3030/api/festivos \
  -p 8080:8080 apicalendario
```
(En PowerShell, sustituir `\` de fin de línea por `` ` `` o escribir el comando en una sola línea.)

## Opción B: un solo comando
```bash
docker compose up -d --build
docker compose down        # para detener y eliminar
```

## Verificación
- `docker ps` → 4 contenedores en ejecución
- `docker exec -it dockerbdfestivos mongosh festivos --eval "db.tipos.find()"`
- `docker exec -it dockerbdcalendario psql -U postgres -d calendariolaboral -c "select * from tipo;"`
- Probar la API de calendario en http://localhost:8080/swagger-ui.html (la llamada a festivos viaja por la red de Docker).
- Logs si algo falla: `docker logs dockerapicalendario`

## Nota
Dentro de la red, las APIs se ubican por **nombre de contenedor**, no por `localhost`. Por eso la URL de Mongo y `festivos.url` se pasan por variables de entorno.
