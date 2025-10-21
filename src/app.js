// Importa el módulo Express para crear el servidor
const express = require('express'); 
// Importa el módulo 'path' para manejar rutas de archivos
const path = require('node:path'); 
// Importa las rutas principales de la aplicación
const rutasMain = require('./routes/main');
// Crea una instancia de la aplicación Express
const app = express(); 

// Sirve archivos estáticos desde la carpeta 'public' (imágenes, CSS, etc.)
app.use(express.static(path.join(__dirname, '../public')));
// Configura EJS como motor de plantillas para renderizar vistas
app.set('view engine','ejs');
// Define la carpeta donde están las vistas EJS
app.set('views', path.join(__dirname,'views'));

app.use(express.urlencoded({ extended: true })); 
// Usa las rutas definidas en 'rutasMain' para la ruta principal
app.use('/', rutasMain);

// Define el puerto donde se ejecuta el servidor (por defecto 3000)
const PORT = process.env.PORT || 3000
// Inicia el servidor y muestra un mensaje en consola
app.listen(PORT, () =>  {console.log(`Servidor escuchando en el puerto: http://localhost:${PORT}`);});