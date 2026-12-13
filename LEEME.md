# Tesorería · Escuela de Música de Pinos Puente

## Puesta en marcha
1. Sube todos los archivos a un repositorio de GitHub y activa GitHub Pages.
2. En la consola de Firebase:
   - Crea el proyecto y una app web; copia su configuración en `firebase-config.js`.
   - Authentication → Correo/contraseña → añade el usuario `tesoreria@musicapinos.local` con la contraseña de Rosi.
   - Authentication → Configuración → Dominios autorizados: añade `TU_USUARIO.github.io`.
   - Firestore → Reglas: pega `firestore.rules`.
3. Abre la app: la primera vez pide la contraseña (una sola vez por dispositivo) y pide el archivo historico.json para importar 2013‑2026.

Sin `firebase-config.js` rellenado funciona en modo local (solo en ese navegador), útil para probar.

## Notas del histórico
- La hoja 2012‑2013 no se importa: sus importes son de relleno (23 €).
- 5 meses del Excel no cuadraban (feb‑2014, jun‑2017, ago‑2017, jun‑2018, feb‑2026). Se ha añadido un apunte «Ajuste de cuadre» para que los saldos coincidan con los del Excel.

## Importante: historico.json NO se sube a GitHub
El repositorio es público y el histórico tiene los pagos a cada profesor. Se importa desde la propia app
(Ajustes → Importar histórico, o al abrirla la primera vez) eligiendo el archivo historico.json del zip.
Después ya queda guardado en Firebase, protegido con la contraseña.
