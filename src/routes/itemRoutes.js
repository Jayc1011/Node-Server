const express = require("express");
const itemController = require("../controllers/itemController");
const { requireAuth, requireRole } = require("../middleware/authMiddleware");
const { validateCreateItem, validateItemQuery } = require("../middleware/validateItem");

const router = express.Router();
router.get("/items", requireAuth, validateItemQuery, itemController.getItems);
router.post("/items", requireAuth, requireRole("admin"), validateCreateItem, itemController.createItem);

module.exports = router;
