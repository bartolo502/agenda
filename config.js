// Configuración de la agenda.
// FIREBASE: los datos de tu proyecto (Firebase → ⚙️ Configuración del proyecto →
// General → Tus apps → app web → "firebaseConfig"). Estos datos NO son secretos:
// lo que protege las citas es el login y las reglas de seguridad (firestore.rules).
// Mientras estén vacíos, la agenda funciona en MODO PRUEBA (solo guarda en este navegador).
window.AGENDA_CONFIG = {
  FIREBASE: {
    apiKey: "AIzaSyBG5i0C6rDXJVghu3tJmzcKxpBW8MOXGmg",
    authDomain: "agenda-helen.firebaseapp.com",
    projectId: "agenda-helen",
    appId: "1:299934615790:web:89fa607f9c40a13b648bff"
  },
  // Al entrar con el usuario "helen", la app usa por dentro el correo helen@agenda.local
  // (es el que hay que crear en Firebase → Authentication → Usuarios).
  DOMINIO_USUARIO: "agenda.local",
  // Botón «Enviar resumen por email» (Google Apps Script «Agenda Helen - resumen semanal»)
  ENVIO_URL: "https://script.google.com/macros/s/AKfycbyQ9qFgcXn_OthVBc6EpqVsMw1LgzZ3jZOXj5fMcwM0_wh1KOAGHuEa7Dq1IPvgugQAtw/exec",
  NOMBRE_CLINICA: "Agenda de citas",
  HORA_INICIO: 7,   // primera hora visible en el calendario
  HORA_FIN: 22,     // última hora visible
  DURACION_POR_DEFECTO: 30 // minutos
};
