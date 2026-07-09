/**
 * O ESCAPARATE — Web App para formularios de Contacto y Pedidos
 * ---------------------------------------------------------------
 * Recibe los envíos de los formularios de la web y te los reenvía
 * por email a oescaparatevinoteca@gmail.com.
 *
 * CÓMO DESPLEGARLO (una sola vez):
 *  1. Ve a https://script.google.com  (con tu cuenta de oescaparatevinoteca@gmail.com).
 *  2. Nuevo proyecto → borra lo que haya y pega TODO este archivo.
 *  3. Guarda (icono del disquete).
 *  4. Implementar → Nueva implementación → Tipo: "Aplicación web".
 *       - Descripción: contacto
 *       - Ejecutar como: Yo (tu cuenta)
 *       - Quién tiene acceso: "Cualquier usuario"
 *  5. Implementar → autoriza los permisos que pida (es tu propia cuenta).
 *  6. Copia la "URL de la aplicación web" (termina en /exec) y pásamela.
 */

var DESTINATARIO = 'oescaparatevinoteca@gmail.com';

function doPost(e) {
  try {
    var p = (e && e.parameter) ? e.parameter : {};
    var name    = p.name    || '';
    var email   = p.email   || '';
    var phone   = p.phone   || '';
    var message = p.message || '';
    var subject = p.subject || 'Nuevo mensaje desde la web de O Escaparate';
    var origin  = p.origin  || 'Formulario web';

    var cuerpo =
      'Origen: ' + origin + '\n' +
      'Nombre: ' + name + '\n' +
      'Email: '  + email + '\n' +
      (phone ? 'Teléfono: ' + phone + '\n' : '') +
      '\nMensaje:\n' + message + '\n';

    MailApp.sendEmail({
      to: DESTINATARIO,
      subject: subject,
      body: cuerpo,
      replyTo: email || DESTINATARIO,
      name: 'Web O Escaparate'
    });

    return json({ success: true });
  } catch (err) {
    return json({ success: false, error: String(err) });
  }
}

function doGet() {
  return json({ status: 'ok' });
}

function json(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
