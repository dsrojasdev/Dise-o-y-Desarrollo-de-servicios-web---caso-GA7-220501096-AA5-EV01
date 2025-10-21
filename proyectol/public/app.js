// JavaScript para manejar el CRUD mínimo: registro e inicio de sesión
// Usa fetch para comunicarse con el backend en /api/register y /api/login

// Helper para mostrar mensajes
function showMessage(elementId, text, isError) {
  const el = document.getElementById(elementId);
  el.textContent = text;
  el.className = 'message ' + (isError ? 'error' : 'success');
}

// Manejar registro
document.getElementById('registerForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('regUsername').value.trim();
  const password = document.getElementById('regPassword').value;

  try {
    const res = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    if (!res.ok) {
      showMessage('regMessage', data.error || 'Error', true);
      return;
    }

    // Mostrar el mensaje exacto solicitado para registro
    showMessage('regMessage', data.message || 'Registro exitoso', false);
    // limpiar campos
    document.getElementById('regPassword').value = '';
  } catch (err) {
    showMessage('regMessage', 'Error de red', true);
  }
});

// Manejar login
document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('logUsername').value.trim();
  const password = document.getElementById('logPassword').value;

  try {
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    if (!res.ok) {
      showMessage('logMessage', data.error || 'Error', true);
      return;
    }

    // Mostrar el mensaje exacto solicitado para login
    showMessage('logMessage', data.message || 'Inicio de sesión exitoso', false);
    // limpiar campo contraseña
    document.getElementById('logPassword').value = '';
  } catch (err) {
    showMessage('logMessage', 'Error de red', true);
  }
});
