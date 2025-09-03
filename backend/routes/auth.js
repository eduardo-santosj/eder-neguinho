const express = require('express');
const jwt = require('jsonwebtoken');
const AuthService = require('../services/authService');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    const user = await AuthService.validarCredenciais(username, password);
    
    if (user) {
      const accessToken = jwt.sign(
        { id: user.id, username: user.username, type: 'access' }, 
        process.env.JWT_SECRET || 'secret',
        { expiresIn: '15m' }
      );
      
      const refreshToken = jwt.sign(
        { id: user.id, username: user.username, type: 'refresh' }, 
        process.env.JWT_REFRESH_SECRET || 'refresh_secret',
        { expiresIn: '7d' }
      );
      
      res.json({ accessToken, refreshToken });
    } else {
      res.status(401).json({ error: 'Credenciais inválidas' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/register', auth, async (req, res) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ error: 'Username e password são obrigatórios' });
    }
    
    const user = await AuthService.criarUsuario(username, password);
    res.json({ success: true, message: 'Usuário criado com sucesso', user });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      res.status(400).json({ error: 'Username já existe' });
    } else {
      res.status(500).json({ error: err.message });
    }
  }
});

router.post('/refresh', (req, res) => {
  const { refreshToken } = req.body;
  
  if (!refreshToken) {
    return res.status(401).json({ error: 'Refresh token não fornecido' });
  }
  
  try {
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET || 'refresh_secret');
    
    if (decoded.type !== 'refresh') {
      return res.status(401).json({ error: 'Token inválido' });
    }
    
    const newAccessToken = jwt.sign(
      { id: decoded.id, username: decoded.username, type: 'access' },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '15m' }
    );
    
    res.json({ accessToken: newAccessToken });
  } catch (error) {
    res.status(401).json({ error: 'Refresh token inválido' });
  }
});

module.exports = router;