const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  const payload = {
    error: err.message || 'Server error',
  };

  if (req.app.get('env') === 'development') {
    payload.stack = err.stack;
  }

  res.status(status).json(payload);
};

module.exports = errorHandler;
