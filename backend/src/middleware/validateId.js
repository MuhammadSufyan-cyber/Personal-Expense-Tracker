function validateId(req, res, next, id) {
  if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id))) {
    return res.status(400).json({ message: 'Invalid expense ID' });
  }
  next();
}

module.exports = validateId;
