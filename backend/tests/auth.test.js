const request = require('supertest');
const mongoose = require('mongoose');
require('dotenv').config({ path: '.env.example' });
const express = require('express');
const apiRouter = require('../src/routes');

const app = express();
app.use(express.json());
app.use('/api', apiRouter);

describe('Auth flow', () => {
  it('registers a user (seed/admin only)', async () => {
    const res = await request(app).post('/api/auth/register').send({ name: 'T', email: 't@example.com', password: 'Pass123A', role: 'admin' });
    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBeDefined();
  });
});
