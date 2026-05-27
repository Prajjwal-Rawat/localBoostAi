import User from './User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'localboost-secret';

function createToken(user) {
  return jwt.sign(
    { userId: user._id.toString(), email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: '1h' }
  );
}

async function createUser(fullName, email, password, role, contactNumber = '', alternateContactNumber = '') {
  const normalizedEmail = email.toLowerCase().trim();

  // Check if user already exists
  const existingUser = await User.findByEmail(normalizedEmail);
  if (existingUser) {
    throw new Error('Email already registered');
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const newUser = new User({
    fullName: fullName.trim(),
    email: normalizedEmail,
    passwordHash,
    role,
    contactNumber: contactNumber.trim(),
    alternateContactNumber: alternateContactNumber.trim(),
  });

  await newUser.save();
  return newUser;
}

async function authenticateUser(email, password) {
  const normalizedEmail = email.toLowerCase().trim();
  const user = await User.findByEmail(normalizedEmail);

  if (!user) {
    throw new Error('Invalid credentials');
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new Error('Invalid credentials');
  }

  return user;
}

async function getUserById(userId) {
  return await User.findById(userId);
}

export {
  createUser,
  authenticateUser,
  getUserById,
  createToken,
};