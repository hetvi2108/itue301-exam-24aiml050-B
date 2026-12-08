/**
 * Request Logger Middleware
 * Logs: [METHOD] [PATH] [STATUS] [RESPONSE-TIME ms]
 * Uses res.on('finish') to capture the final status code
 */
const requestLogger = (req, res, next) => {
  const startTime = Date.now();

  // Listen for response finish event
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    const logMessage = `[${req.method}] [${req.path}] [${res.statusCode}] [${duration} ms]`;
    console.log(logMessage);
  });

  next();
};

export default requestLogger;
