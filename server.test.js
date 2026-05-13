const request = require('supertest');
const app = require('./server');

describe('TaskPulse API', () => {
  it('should create a new task (US-01)', async () => {
    const res = await request(app)
      .post('/tasks')
      .send({ title: 'Test Task', description: 'Test Description' });
    
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.title).toBe('Test Task');
  });

  it('should list all tasks (US-02)', async () => {
    const res = await request(app).get('/tasks');
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('should complete a task (US-03)', async () => {
    const res = await request(app).patch('/tasks/1/complete');
    expect(res.statusCode).toEqual(200);
    expect(res.body.status).toBe('completed');
  });

  it('should delete a task (US-04)', async () => {
    const res = await request(app).delete('/tasks/1');
    expect(res.statusCode).toEqual(204);
    
    const listRes = await request(app).get('/tasks');
    expect(listRes.body.length).toBe(0);
  });

  it('should return 200 for health check', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toEqual(200);
    expect(res.body.status).toBe('UP');
  });
});
