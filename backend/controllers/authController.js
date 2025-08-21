const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET;

const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password)
      return res.status(400).json({ message: 'Username or password were not provided' });

    const user = await User.findOne({
      where: {
        username: username,
        role: 'branch_manager'
      }
    });

    // While it's only the that username was not found, the user shouldn't know
    // otherwise, attackers could brute force their way into finding valid usernames
    if (!user)
      return res.status(401).json({ message: 'Invalid username or password' });

    // Password is invalid, but again the user shouldn't know this specifically 
    if (!await bcrypt.compare(password, user.password))
      return res.status(401).json({ message: 'Invalid username or password' });

    const accessToken = jwt.sign(
      {
        id: user.id,
        username: user.username,
        role: user.role
      },
      JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({
      accessToken,
      user: {
        id: user.id,
        username: user.username,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Login error:', error.message);
    res.status(500).json({ message: 'Something went wrong' });
  }
}

module.exports = {
  login
}