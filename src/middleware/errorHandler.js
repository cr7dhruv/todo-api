module.exports = (err, req, res, next) => {
  console.error(err);
  if (res.headersSent) return next(err);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({ status: 'error', message: err.message || 'Internal Server Error' });
};
