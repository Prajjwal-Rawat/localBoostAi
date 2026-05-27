import { createUser, authenticateUser, getUserById, createToken } from '../models/userModel.js';

async function signup(req, res) {
  const { fullName, email, password, role, contactNumber, alternateContactNumber } = req.body;
  if (!fullName || !email || !password || !role) {
    return res.status(400).json({ message: 'Full name, email, password, and role are required' });
  }
  
  if (role === 'vendor' && !contactNumber) {
    return res.status(400).json({ message: 'Contact number is required for vendors' });
  }

  try {
    const newUser = await createUser(fullName, email, password, role, contactNumber, alternateContactNumber);
    const token = createToken(newUser);

    res.status(201).json({
      token,
      user: {
        id: newUser.id,
        fullName: newUser.fullName,
        email: newUser.email,
        role: newUser.role,
        contactNumber: newUser.contactNumber,
      },
    });
  } catch (error) {
    res.status(409).json({ message: error.message });
  }
}

async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  try {
    const user = await authenticateUser(email, password);
    const token = createToken(user);

    res.json({
      token,
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
}

async function getProfile(req, res) {
  try {
    const user = await getUserById(req.user.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      id: user._id.toString(),
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
}

export {
  signup,
  login,
  getProfile,
};