const API_KEY = '123';

const validarApiKey = (req, res, next) => {
  const apiKey = req.headers['x-api-key'];
  
  if (!apiKey) {
    return res.status(401).json({ error: 'API Key requerida' });
  }
  
  if (apiKey !== API_KEY) {
    return res.status(403).json({ error: 'API Key inválida' });
  }
  
  next();
};

module.exports = validarApiKey;