// ===== Configuración de Firebase =====
// 1) Pega aquí la configuración de tu proyecto (Consola de Firebase > Configuración del proyecto > Tus apps > Web).
// 2) Crea en Authentication un usuario con el correo de abajo y la contraseña que tendrá Rosi.
// Mientras FIREBASE_CONFIG sea null, la app funciona en "modo local" (datos solo en este navegador).

window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBX3141cMbyNTou0ERM6QlllTykt-7d5hc",
  authDomain: "tesoreria-musica-pinos.firebaseapp.com",
  projectId: "tesoreria-musica-pinos",
  storageBucket: "tesoreria-musica-pinos.firebasestorage.app",
  messagingSenderId: "245039724988",
  appId: "1:245039724988:web:3e0cccad42edee65c4d3b9"
};
/* Ejemplo:
window.FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "tesoreria-musica-pinos.firebaseapp.com",
  projectId: "tesoreria-musica-pinos",
  storageBucket: "tesoreria-musica-pinos.appspot.com",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:xxxxxxxx"
};
*/

// Usuario único de tesorería (la contraseña NO se escribe aquí).
window.TESORERIA_EMAIL = "tesoreria@musicapinos.local";
