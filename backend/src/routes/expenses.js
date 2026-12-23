const express = require('express');
const controller = require('../controllers/expenseController');
const validateId = require('../middleware/validateId');

const router = express.Router();

router.param('id', validateId);

router.get('/', controller.list);
router.get('/:id', controller.getOne);
router.post('/', controller.create);
router.put('/:id', controller.update(false));
router.patch('/:id', controller.update(true));
router.delete('/:id', controller.remove);

module.exports = router;
