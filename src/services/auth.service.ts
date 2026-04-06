import prisma from '../config/db';
import { comparePasswords } from '../utils/password';
import { generateToken } from '../utils/jwt';

export const loginUser = async (email: string, password: string) => {
  // 1. Find user by email
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new Error('Invalid credentials');
  }

  // 2. Check if active
  if (user.status === 'INACTIVE') {
    throw new Error('Account is inactive');
  }

  // 3. Verify password
  const isMatch = await comparePasswords(password, user.passwordHash);
  if (!isMatch) {
    throw new Error('Invalid credentials');
  }

  // 4. Generate Token
  const token = generateToken(user.id, user.role);
  
  return {
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
    token
  };
};