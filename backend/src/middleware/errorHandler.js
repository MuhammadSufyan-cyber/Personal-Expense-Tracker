const notFoundHandler = (req, res) => {
  res.status(404).json({ message: 'Route not found' });
};

// Express recognises an error handler by its four arguments.
const errorHandler = (error, req, res, next) => {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON body' });
  }
  console.error(error);
  res.status(500).json({ message: 'Internal server error' });
};

module.exports = { notFoundHandler, errorHandler };
