/* ============================================================
   logout.js – Versión corregida para SegurAR
   ============================================================ */

(function () {
  console.log("Cerrando sesión...");

  // 🔹 SOLO elimina los datos de SESIÓN (NO usuarios ni pólizas)
  const clavesSesion = ['usuario_actual', 'auth'];
  
  clavesSesion.forEach(clave => {
    try {
      localStorage.removeItem(clave);
      sessionStorage.removeItem(clave);
    } catch (e) {
      console.warn(`No se pudo eliminar ${clave}`, e);
    }
  });

  // 🔹 Mensaje en consola para depuración
  console.info("Sesión cerrada correctamente. Redirigiendo al inicio...");

  // 🔹 Pequeño efecto visual de salida (opcional)
  document.body.style.opacity = "0.7";
  document.body.style.transition = "opacity 0.5s ease-in-out";

  // 🔹 Redirigir al login después de 0.5 segundos
  setTimeout(() => {
    window.location.href = "../index.html";
  }, 500);
})();