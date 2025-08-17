# Minimal wrapper to allow optional init scripts on first run
FROM mongo:7.0

# Any *.js or *.sh here runs once when the DB is first created
COPY init/ /docker-entrypoint-initdb.d/
