const itemService = require("../services/itemService");

function getItems(req, res, next) {
  try {
    res.json({ data: itemService.listItems(req.query) });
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

function patchItem(req, res, next) {
  try {
    const item = itemService.updateItem(req.params.id, req.body);
    res.json({ data: item });
  } catch (err) {
    next(err);
  }
}

function deleteItem(req, res, next) {
  try {
    itemService.deleteItem(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = { getItems, createItem, patchItem, deleteItem };
