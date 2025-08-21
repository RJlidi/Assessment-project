const jwt = require('jsonwebtoken');

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token)
    return res.status(401).json({ message: 'Access token was not provided' });

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err)
      return res.status(403).json({ message: 'Provided token is invalid or expired' });

    if (user.role !== 'branch_manager')
      return res.status(403).json({ message: 'Access denied. This action requires a branch manager role' });

    req.user = user;
    next();
  });
};

module.exports = authenticateToken;