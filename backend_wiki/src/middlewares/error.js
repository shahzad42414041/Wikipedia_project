exports.notFound = (req, res) => res.status(404).json({ message: `Not found: ${req.originalUrl}` });

exports.errorHandler = (err, _req, res, _next) => {
  let status = res.statusCode >= 400 ? res.statusCode : 500;
  let message = err.message;
  if (err.code === 11000) { status = 400; message = 'An article with this title already exists.'; }
  if (err.name === 'ValidationError') {
    status = 400;
    message = Object.values(err.errors).map((e) => e.message).join(' ');
  }
  if (err.name === 'CastError') status = 400;
  res.status(status).json({ message });
};
