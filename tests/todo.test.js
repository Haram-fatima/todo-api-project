const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../src/app');

describe('Todo API Tests', () => {
    beforeAll(async () => {
        // Test database connection
        await mongoose.connect(process.env.MONGODB_URI_TEST || 'mongodb://localhost:27017/todo-test');
    });

    afterAll(async () => {
        await mongoose.connection.close();
    });

    test('GET / - Should return API status', async () => {
        const response = await request(app).get('/');
        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe('Todo API is running...');
    });

    test('POST /api/todos - Should create a new todo', async () => {
        const newTodo = {
            title: 'Test Todo',
            description: 'This is a test todo'
        };

        const response = await request(app)
            .post('/api/todos')
            .send(newTodo);

        expect(response.statusCode).toBe(201);
        expect(response.body.success).toBe(true);
        expect(response.body.data).toHaveProperty('title', 'Test Todo');
    });

    test('GET /api/todos - Should return all todos', async () => {
        const response = await request(app).get('/api/todos');
        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(Array.isArray(response.body.data)).toBe(true);
    });
});
