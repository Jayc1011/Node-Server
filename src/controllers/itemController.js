const itemService = require("../services/itemService");

function getItems(req, res, next) {
  try {
    const items = itemService.listItems({
      completed: req.query.completed,
      q: req.query.q
    });
    res.json({ data: items });
  } catch (err) {
    next(err);
  }
}

function createItem(req, res, next) {
  try {
    const item = itemService.addItem(req.body.title);
    res.status(201).json({ data: item });
  } catch (err) {
    next(err);
  }
}

module.exports = { getItems, createItem };
