// ============================================
// login/script.js
// ============================================
// Simula un backend local (sin servidor real)
// Guarda usuarios, sesión y login en localStorage
// ============================================

// === Usuarios de demostración (pre-cargados) ===
const USERS_DEMO = [
  { nombre: 'Administrador Demo', email: 'admin@demo.com', password: 'Admin123!', rol: 'admin' },
  { nombre: 'Cliente Demo', email: 'cliente@demo.com', password: 'Cliente123!', rol: 'cliente' }
];

// Autoejecutable: se ejecuta apenas carga el script
(function () {

  // === Elementos del DOM ===
  const form = document.getElementById('loginForm'); // Formulario principal
  const alertContainer = document.getElementById('alert-container'); // Contenedor de alertas

  // ============================================
  // 1️⃣ Inicialización de datos demo
  // ============================================
  if (!localStorage.getItem('usuarios')) {
    localStorage.setItem('usuarios', JSON.stringify([
      { nombre: 'Administrador Demo', email: 'admin@demo.com', password: 'Admin123!', rol: 'admin' },
      { nombre: 'Cliente Demo', email: 'cliente@demo.com', password: 'Cliente123!', rol: 'cliente' }
    ]));
  }

  // Si no hay pólizas almacenadas, se crean las demo
  if (!localStorage.getItem('polizas')) {
    const hoy = new Date();
    hoy.setFullYear(hoy.getFullYear() + 1); // vence en 1 año
    const fechaVenc = hoy.toISOString().split('T')[0];

    const polizasDemo = [
      {
        numero: "1001",
        cliente: "Cliente Demo", // importante: coincide con el nombre del usuario cliente
        tipo: "Auto",
        vencimiento: fechaVenc
      }
    ];

    localStorage.setItem('polizas', JSON.stringify(polizasDemo));
  }

  // ============================================
  // 2️⃣ Evento de Login (envío del formulario)
  // ============================================
  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }

    const email = (document.getElementById('email').value || '').trim().toLowerCase();
    const pass = document.getElementById('password').value.trim();

    // ============================================
    // 3️⃣ Cargar usuarios (demo + locales)
    // ============================================
    const usuariosLocales = JSON.parse(localStorage.getItem('usuarios') || '[]');
    const usuarios = [...USERS_DEMO, ...usuariosLocales];

    // ============================================
    // 4️⃣ Verifica credenciales ingresadas
    // ============================================
    const user = usuarios.find(u =>
      u.email.toLowerCase() === email && u.password === pass
    );

    if (!user) {
      if (alertContainer) {
        alertContainer.innerHTML = `
          <div class="alert alert-danger text-center alert-dismissible fade show" role="alert">
            <i class="bi bi-exclamation-triangle-fill me-2"></i>
            Correo o contraseña incorrectos.
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
          </div>`;
      } else {
        alert('Correo o contraseña incorrectos.');
      }
      return;
    }

    // ============================================
    // 5️⃣ Guardar sesión activa
    // ============================================
    const payload = { nombre: user.nombre, email: user.email, rol: user.rol };
    localStorage.setItem('usuario_actual', JSON.stringify(payload));
    localStorage.setItem('auth', JSON.stringify(payload));

    // ============================================
    // 6️⃣ Redirección según el rol
    // ============================================
    if (user.rol === 'admin') {
      window.location.href = "./app/dashboard_admin.html";
    } else if (user.rol === 'cliente') {
      window.location.href = "./app/dashboard_cliente.html";
    } else {
      alert('Rol desconocido. Contacte al administrador.');
    }
  });

})(); // Fin de la función autoejecutable
