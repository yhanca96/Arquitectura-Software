FROM postgres:latest
COPY ["DDL - Calendario Laboral.sql", "/tmp/ddl.sql"]
COPY ["DML - Calendario Laboral.sql", "/tmp/dml.sql"]
# El DDL original hace DROP/CREATE DATABASE (falla en un motor nuevo con ON_ERROR_STOP).
# Se arma un único script: crea la BD, cambia la conexión (\c), crea tablas y carga datos.
RUN { printf '%s\n' 'CREATE DATABASE calendariolaboral;' '\c calendariolaboral'; \
      grep -v -i -e 'DROP DATABASE' -e 'CREATE DATABASE' /tmp/ddl.sql; \
      cat /tmp/dml.sql; } > /docker-entrypoint-initdb.d/01-calendario.sql \
    && rm /tmp/ddl.sql /tmp/dml.sql
