const { Client, Users } = require('node-appwrite');

/**
 * Appwrite Function para envío automático de verificación de email
 * Estructura corregida: src/main.js
 */
exports.default = async ({ req, res, log, error }) => {
  try {
    log('🚀 Función iniciada correctamente');

    // Parsear el payload del evento
    const payload = JSON.parse(req.payload || '{}');
    const { userId, email, name } = payload;

    log(`📧 Procesando usuario: ${email} (ID: ${userId})`);

    // Validar datos
    if (!userId || !email) {
      error('❌ Faltan datos del usuario');
      return res.json({ success: false, error: 'Datos incompletos' }, 400);
    }

    // Configurar cliente
    const client = new Client()
      .setEndpoint(process.env.APPWRITE_ENDPOINT || 'https://cloud.appwrite.io/v1')
      .setProject(process.env.APPWRITE_PROJECT_ID)
      .setKey(process.env.APPWRITE_API_KEY);

    const users = new Users(client);
    const verificationUrl = process.env.VERIFICATION_URL || 'https://tu-app.com/verify';

    log(`🔗 Enviando verificación a: ${verificationUrl}`);

    // Enviar verificación
    const verification = await users.createEmailVerification(userId, verificationUrl);

    log(`✅ Verificación enviada exitosamente`);
    log(`📋 Token ID: ${verification.$id}`);

    return res.json({
      success: true,
      message: 'Verificación de email enviada',
      data: {
        userId: userId,
        email: email,
        verificationId: verification.$id
      }
    });

  } catch (err) {
    error(`❌ Error: ${err.message}`);
    error(`📍 Stack: ${err.stack}`);

    return res.json({
      success: false,
      error: err.message
    }, 500);
  }
};