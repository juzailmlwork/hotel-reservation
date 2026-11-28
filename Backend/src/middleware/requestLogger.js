// Logs one line per request once the response has been sent, e.g.
//   [2026-11-28T13:45:01.123Z] POST /api/auth/login 200 12.3ms
// Only method, path, status and duration are logged: never bodies or headers,
// so passwords and tokens stay out of the logs.
function requestLogger({ log = console.log } = {}) {
  return (req, res, next) => {
    const start = process.hrtime.bigint();

    res.on('finish', () => {
      const ms = Number(process.hrtime.bigint() - start) / 1e6;
      log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} ${res.statusCode} ${ms.toFixed(1)}ms`);
    });

    next();
  };
}

module.exports = { requestLogger };
