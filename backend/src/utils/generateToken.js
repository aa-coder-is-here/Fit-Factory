import jwt from 'jsonwebtoken';

const generateToken = (userId, expiresIn = '7d') => {
  if (!process.env.JWT_SECRET_KEY) {
    throw new Error('JWT_SECRET_KEY is not defined in environment variables');
  }
  return jwt.sign({ userId }, process.env.JWT_SECRET_KEY, { expiresIn });
};

export default generateToken;
