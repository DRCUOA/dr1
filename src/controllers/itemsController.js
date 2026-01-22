const itemService = require('../services/itemService');

const listItems = async (req, res) => {
  const items = await itemService.listItems();
  res.json({ data: items });
};

const getItem = async (req, res) => {
  const item = await itemService.getItem(Number(req.params.id));
  res.json({ data: item });
};

const createItem = async (req, res) => {
  const item = await itemService.createItem(req.body.name);
  res.status(201).json({ data: item });
};

module.exports = {
  listItems,
  getItem,
  createItem,
};
