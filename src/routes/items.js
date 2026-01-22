const express = require('express');
const itemsController = require('../controllers/itemsController');
const asyncHandler = require('../middleware/asyncHandler');

const router = express.Router();

router.get('/', asyncHandler(itemsController.listItems));
router.get('/:id', asyncHandler(itemsController.getItem));
router.post('/', asyncHandler(itemsController.createItem));

module.exports = router;
