// Valores por defecto para ejecución local; en Docker se sobreescriben con variables de entorno
module.exports = {
    SERVIDOR: process.env.BD_SERVIDOR || 'localhost',
    PUERTO: process.env.BD_PUERTO || '27017',
    BASEDATOS: process.env.BD_NOMBRE || 'festivos',
    USUARIO: process.env.BD_USUARIO || '',
    CLAVE: process.env.BD_CLAVE || ''
}
