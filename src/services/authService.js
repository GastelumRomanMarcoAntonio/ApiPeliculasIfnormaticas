const Usuario = require('../modules/usuario');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'tu_clave_secreta_aqui'; // En producción usar variable de entorno

class AuthService {
  async login(username, password) {
    try {
      const usuario = await Usuario.findOne({ where: { username } });
      
      if (!usuario) {
        throw new Error('Usuario no encontrado');
      }

      const passwordValida = await usuario.validarPassword(password);
      
      if (!passwordValida) {
        throw new Error('Contraseña incorrecta');
      }

      // Generar token JWT
      const token = jwt.sign(
        { 
          id: usuario.id, 
          username: usuario.username,
          email: usuario.email
        },
        JWT_SECRET,
        { expiresIn: '24h' }
      );

      return {
        token,
        usuario: {
          id: usuario.id,
          username: usuario.username,
          email: usuario.email
        }
      };
    } catch (error) {
      throw error;
    }
  }

  async registrar(username, email, password) {
    try {
      const usuarioExistente = await Usuario.findOne({ 
        where: { 
          [require('sequelize').Op.or]: [
            { username },
            { email }
          ]
        } 
      });

      if (usuarioExistente) {
        throw new Error('Usuario o email ya existe');
      }

      const usuario = await Usuario.create({
        username,
        email,
        password
      });

      return {
        id: usuario.id,
        username: usuario.username,
        email: usuario.email
      };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = new AuthService();