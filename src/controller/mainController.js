// Importa el módulo 'path' (no se usa en este archivo, pero puede ser útil)
const path= require('node:path');
// Importa los datos de productos desde un archivo JSON
const data = require('../models/producto.json');
const dataa = require('../models/servicio.json');

// Controlador principal con la función 'index'
const controller= {
    // La función 'index' responde a la ruta principal
    index: (req, res) => {
        // Renderiza la vista 'index' y le pasa los datos de productos
        // También pasamos query params para mostrar mensajes (por ejemplo login=success)
        res.render('index', {
            data:data,
            dataa:dataa,
            query: req.query
        });
    },
    form: (req, res) => {
        res.render('form'); 
    },
    // Muestra el formulario de ventas
    ventasForm: (req, res) => {
        res.render('ventas');
    },
    // Procesa el envío del formulario de ventas y guarda en el JSON correspondiente
    processVenta: (req, res) => {
        const fs = require('fs');
        const path = require('node:path');
        const { nombre, precio, img, tipo } = req.body;

        const nuevo = {
            id: Date.now(),
            nombre: nombre,
            precio: precio,
            img: img
        };

        const archivo = tipo === 'servicio' ? path.join(__dirname, '../models/servicio.json') : path.join(__dirname, '../models/producto.json');

        try {
            const contenido = fs.readFileSync(archivo, 'utf8');
            const arr = JSON.parse(contenido);
            arr.push(nuevo);
            fs.writeFileSync(archivo, JSON.stringify(arr, null, 4), 'utf8');
            return res.redirect('/');
        } catch (err) {
            console.error('Error guardando venta:', err);
            return res.status(500).send('Error al guardar la venta');
        }
    },
    // Muestra el formulario de registro
    registerForm: (req, res) => {
        res.render('register');
    },
    // Procesa registro de usuario y guarda en usuario.json
    processRegister: (req, res) => {
        const fs = require('fs');
        const path = require('node:path');
        const { nombre, apellido, email, password, confirmPassword } = req.body;

        // Validación básica de contraseñas
        if (!nombre || !apellido || !email || !password || !confirmPassword) {
            return res.status(400).send('Todos los campos son obligatorios');
        }
        if (password !== confirmPassword) {
            return res.status(400).send('Las contraseñas no coinciden');
        }

        const nuevoUsuario = {
            id: Date.now(),
            nombre,
            apellido,
            email,
            password // Nota: en producción hay que hashear la contraseña
        };

        const archivo = path.join(__dirname, '../models/usuario.json');
        try {
            let arr = [];
            if (fs.existsSync(archivo)) {
                const contenido = fs.readFileSync(archivo, 'utf8');
                arr = contenido ? JSON.parse(contenido) : [];
            }
            arr.push(nuevoUsuario);
            fs.writeFileSync(archivo, JSON.stringify(arr, null, 4), 'utf8');
            return res.redirect('/');
        } catch (err) {
            console.error('Error guardando usuario:', err);
            return res.status(500).send('Error al guardar el usuario');
        }
    },
    processForm: (req, res) => {
        const { name, email, message } = req.body;
        console.log('Dato recibido del formulario: ', { name, email, message });
        res.send('Formulario recibido correctamente');  
    }
    ,
    // Muestra formulario de login
    loginForm: (req, res) => {
        // Si llega un error por query, lo mostramos
        const error = req.query.error;
        res.render('login', { error });
    },
    // Procesa login: valida contra usuario.json
    processLogin: (req, res) => {
        const fs = require('fs');
        const path = require('node:path');
        const { email, password } = req.body;
        const archivo = path.join(__dirname, '../models/usuario.json');
        try {
            if (!fs.existsSync(archivo)) {
                return res.redirect('/login?error=Credenciales+inválidas');
            }
            const contenido = fs.readFileSync(archivo, 'utf8');
            const usuarios = contenido ? JSON.parse(contenido) : [];
            const user = usuarios.find(u => u.email === email && u.password === password);
            if (user) {
                // Redirigimos al inicio con query indicando éxito
                return res.redirect('/?login=success');
            } else {
                return res.redirect('/login?error=Credenciales+inválidas');
            }
        } catch (err) {
            console.error('Error procesando login:', err);
            return res.redirect('/login?error=Error+del+servidor');
        }
    }
}
// Exporta el controlador para usarlo en las rutas
module.exports = controller; 