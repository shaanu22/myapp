const request = require('supertest');

let server;
let app;

beforeAll(() => {
  app = require('../src/index');
  server = app.listen(0);   // port 0 = random available port
});

afterAll((done) => {
  server.close(done);        // cleanly close server after all tests
});

describe('MyApp', () => {
  it('GET / returns 200 with environment info', async () => {
    const res = await request(server).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('message');
    expect(res.body).toHaveProperty('environment');
  });

  it('GET /healthz returns healthy', async () => {
    const res = await request(server).get('/healthz');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('healthy');
  });

  it('GET /readyz returns ready', async () => {
    const res = await request(server).get('/readyz');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ready');
  });

  it('GET /metrics returns Prometheus metrics', async () => {
    const res = await request(server).get('/metrics');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('http_requests_total');
  });
});
