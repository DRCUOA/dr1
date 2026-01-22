const itemModel = require('../models/itemModel');

const listItems = () => itemModel.listItems();

const getItem = async (id) => {
  const item = await itemModel.getItem(id);
  if (!item) {
    const error = new Error('Item not found');
    error.status = 404;
    throw error;
  }
  return item;
};

const createItem = async (name) => {
  if (!name || typeof name !== 'string') {
    const error = new Error('Name is required');
    error.status = 400;
    throw error;
  }
  return itemModel.createItem(name.trim());
};

module.exports = {
  listItems,
  getItem,
  createItem,
};
