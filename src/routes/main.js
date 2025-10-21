// Importa Express para manejar rutas
const express = require('express');

// Crea un nuevo router de Express
const router = express.Router();
// Importa el controlador principal
const mainController = require('../controller/mainController');

// Define la ruta principal '/' y la función que se ejecuta al acceder
router.get('/', mainController.index);

router.get('/contacto', mainController.form);

// Define la ruta '/form' para mostrar el formulario
router.post('/form', mainController.processForm);

// Rutas para ventas: mostrar formulario y procesar envío
router.get('/ventas', mainController.ventasForm);
router.post('/ventas', mainController.processVenta);

// Rutas para registro de usuarios
router.get('/register', mainController.registerForm);
router.post('/register', mainController.processRegister);

// Rutas para login
router.get('/login', mainController.loginForm);
router.post('/login', mainController.processLogin);

// Exporta el router para que pueda ser usado en app.js
module.exports = router;