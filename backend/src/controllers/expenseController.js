// Turns HTTP requests into service calls and JSON responses.
const expenseService = require('../services/expenseService');
const { validateExpense } = require('../validators/expenseValidator');

const notFound = (res) => res.status(404).json({ message: 'Expense not found' });

async function list(req, res, next) {
  try {
    res.status(200).json(await expenseService.findAll());
  } catch (error) {
    next(error);
  }
}

async function getOne(req, res, next) {
  try {
    const expense = await expenseService.findById(req.params.id);
    if (!expense) return notFound(res);
    res.status(200).json(expense);
  } catch (error) {
    next(error);
  }
}

async function create(req, res, next) {
  try {
    const { data, message } = validateExpense(req.body);
    if (message) return res.status(400).json({ message });
    res.status(201).json(await expenseService.create(data));
  } catch (error) {
    next(error);
  }
}

// partial is true for PATCH and false for PUT.
const update = (partial) => async (req, res, next) => {
  try {
    const { data, message } = validateExpense(req.body, partial);
    if (message) return res.status(400).json({ message });
    const expense = await expenseService.update(req.params.id, data);
    if (!expense) return notFound(res);
    res.status(200).json(expense);
  } catch (error) {
    next(error);
  }
};

async function remove(req, res, next) {
  try {
    const expense = await expenseService.remove(req.params.id);
    if (!expense) return notFound(res);
    res.status(200).json({ message: 'Expense deleted' });
  } catch (error) {
    next(error);
  }
}

module.exports = { list, getOne, create, update, remove };
