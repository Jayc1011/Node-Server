const express = require("express");
const itemController = require("../controllers/itemController");
const { requireAuth, requireRole } = require("../middleware/authMiddleware");

const router = express.Router();
router.get("/items", requireAuth, itemController.getItems);
router.post("/items", requireAuth, requireRole("admin"), itemController.createItem);
router.patch("/items/:id", requireAuth, requireRole("admin"), itemController.patchItem);
router.delete("/items/:id", requireAuth, requireRole("admin"), itemController.deleteItem);

module.exports = router;
