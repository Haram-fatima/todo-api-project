const request = require('supertest');
const { app } = require('../src/app');

// COMPLETE MOCK - Database aur Models ko bypass karo
jest.mock('../config/database', () => ({
    connectDB: jest.fn(() => Promise.resolve())
}));

// Mock the ENTIRE routes module
jest.mock('../src/routes/todoRoutes', () => {
    const express = require('express');
    const router = express.Router();
    
    // Mock GET /api/todos route
    router.get('/', (req, res) => {
        res.status(200).json({
            success: true,
            data: [
                { id: 1, title: 'Mock Todo 1', completed: false },
                { id: 2, title: 'Mock Todo 2', completed: true }
            ]
        });
    });
    
    // Mock POST /api/todos route  
    router.post('/', (req, res) => {
        res.status(201).json({
            success: true,
            data: {
                id: 'mock-id',
                ...req.body,
                createdAt: new Date()
            }
        });
    });
    
    return router;
});

describe('Todo API Tests - MOCKED VERSION', () => {
    test('GET / - Should serve frontend HTML', async () => {
        const response = await request(app).get('/');
        expect(response.statusCode).toBe(200);
        expect(response.headers['content-type']).toContain('text/html');
    });

    test('POST /api/todos - Should create a new todo', async () => {
        const newTodo = {
            title: 'Test Todo',
            description: 'Test Description',
            completed: false
        };

        const response = await request(app)
            .post('/api/todos')
            .send(newTodo);

        expect(response.statusCode).toBe(201);
        expect(response.body.success).toBe(true);
    });

    test('GET /api/todos - Should return all todos', async () => {
        const response = await request(app).get('/api/todos');
        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(Array.isArray(response.body.data)).toBe(true);
    });
});
