const express = require('express');
const request = require('supertest');
const { requestLogger } = require('../src/middleware/requestLogger');

function appWithLogger(log) {
  const app = express();
  app.use(express.json());
  app.use(requestLogger({ log }));
  app.get('/ok', (req, res) => res.json({ ok: true }));
  app.post('/login', (req, res) => res.status(401).json({ message: 'no' }));
  return app;
}

describe('requestLogger', () => {
  test('logs method, path with query, status and duration', async () => {
    const log = jest.fn();
    await request(appWithLogger(log)).get('/ok?page=2');

    expect(log).toHaveBeenCalledTimes(1);
    expect(log.mock.calls[0][0]).toMatch(
      /^\[\d{4}-\d{2}-\d{2}T[\d:.]+Z\] GET \/ok\?page=2 200 \d+\.\dms$/
    );
  });

  test('logs error status codes', async () => {
    const log = jest.fn();
    await request(appWithLogger(log)).post('/login').send({ username: 'a' });

    expect(log.mock.calls[0][0]).toContain('POST /login 401');
  });

  test('never logs the request body', async () => {
    const log = jest.fn();
    await request(appWithLogger(log))
      .post('/login')
      .send({ username: 'admin@hotel.com', password: 'super-secret-pw' });

    const line = log.mock.calls[0][0];
    expect(line).not.toContain('super-secret-pw');
    expect(line).not.toContain('admin@hotel.com');
  });
});
