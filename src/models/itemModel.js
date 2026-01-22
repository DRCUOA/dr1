const db = require('./db');

const listItems = async () => {
  const { rows } = await db.query('SELECT id, name, created_at FROM items ORDER BY id');
  return rows;
};

const getItem = async (id) => {
  const { rows } = await db.query('SELECT id, name, created_at FROM items WHERE id = $1', [id]);
  return rows[0];
};

const createItem = async (name) => {
  const { rows } = await db.query(
    'INSERT INTO items (name) VALUES ($1) RETURNING id, name, created_at',
    [name]
  );
  return rows[0];
};

module.exports = {
  listItems,
  getItem,
  createItem,
};
