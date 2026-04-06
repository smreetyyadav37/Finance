import request from 'supertest';
import app from '../app'; 
import prisma from '../config/db';

afterAll(async () => {
  await prisma.$disconnect();
});

describe('API Integration Tests', () => {
  
  describe('GET /health', () => {
    it('should return a 200 OK status and success message', async () => {
      const response = await request(app).get('/health');
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
    });
  });

  describe('Authentication Security', () => {
    it('should reject login with incorrect password', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'admin@finance.com',
          password: 'wrongpassword123'
        });
      
      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
    });

    it('should block access to /api/transactions without a token', async () => {
      const response = await request(app).get('/api/transactions');
      
      expect(response.status).toBe(401);
      expect(response.body.error).toContain('Access denied');
    });
  });

});