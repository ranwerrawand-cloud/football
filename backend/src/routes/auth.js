import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { query } from '../config/db.js';
import { env } from '../config/env.js';

const router = Router();

router.post('/register', async (req, res) => {
  const { email, password, role = 'viewer', fullName } = req.body;
  const hashed = await bcrypt.hash(password, 10);

  const [user] = await query(
    `INSERT INTO users (email, password_hash, role, full_name)
     VALUES ($1, $2, $3, $4)
     RETURNING id, email, role, full_name`,
    [email, hashed, role, fullName]
  );

  return res.status(201).json(user);
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const [user] = await query('SELECT * FROM users WHERE email = $1', [email]);

  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = jwt.sign(
    { id: user.id, role: user.role, email: user.email },
    env.jwtSecret,
    {
      expiresIn: '12h'
    }
  );

  return res.json({ token });
});

export default router;
