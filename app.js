const http = require('http'); // Importar módulo http

// Crear servidor
const server = http.createServer((req, res) => {
  // Configurar cabecera
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  // Enviar respuesta y cerrar
  res.end('¡Hola Mundo!');
});

// Poner el servidor en escucha
server.listen(3000, () => {
  console.log('Servidor escuchando en http://localhost:3000');
});