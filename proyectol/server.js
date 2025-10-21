// Servicio simple de autenticación usando Express
// Recibe peticiones de registro e inicio de sesión desde el frontend

const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para servir archivos estáticos (frontend)
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.json());

const USERS_FILE = path.join(__dirname, 'users.json');

// Lee usuarios desde el archivo JSON. Si no existe, devuelve array vacío.
function readUsers() {
  try {
    const data = fs.readFileSync(USERS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

// Escribe usuarios en el archivo JSON
function writeUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
}

// Endpoint para registro: recibe { username, password }
app.post('/api/register', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Usuario y contraseña requeridos' });
  }

  const users = readUsers();
  const exists = users.find(u => u.username === username);
  if (exists) {
    return res.status(409).json({ error: 'Usuario ya existe' });
  }

  // Hashear la contraseña antes de guardar
  const hashed = bcrypt.hashSync(password, 10);
  users.push({ username, password: hashed });
  writeUsers(users);

  return res.json({ message: 'Registro exitoso' });
});

// Endpoint para login: recibe { username, password }
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Usuario y contraseña requeridos' });
  }

  const users = readUsers();
  const user = users.find(u => u.username === username);
  if (!user) {
    return res.status(401).json({ error: 'Error en la autenticación' });
  }

  const match = bcrypt.compareSync(password, user.password);
  if (!match) {
    return res.status(401).json({ error: 'Error en la autenticación' });
  }

  // Autenticación satisfactoria — mensaje claro para el frontend
  return res.json({ message: 'Inicio de sesión exitoso' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
