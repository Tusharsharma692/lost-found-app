const express = require('express');
const Item = require('../models/Item');
const auth = require('../middleware/auth');

const router = express.Router();

// Add item
router.post('/', auth, async (req, res) => {
  const item = await Item.create({ ...req.body, user: req.user.id });
  res.json(item);
});

// Get all items
router.get('/', async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

// Search
router.get('/search', async (req, res) => {
  const items = await Item.find({
    itemName: new RegExp(req.query.name, 'i')
  });
  res.json(items);
});

// Update (ONLY OWNER)
router.put('/:id', auth, async (req, res) => {
  const item = await Item.findById(req.params.id);

  if (!item) return res.status(404).json({ msg: "Item not found" });

  if (item.user.toString() !== req.user.id) {
    return res.status(401).json({ msg: "Not authorized" });
  }

  const updated = await Item.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updated);
});

// Delete (ONLY OWNER)
router.delete('/:id', auth, async (req, res) => {
  const item = await Item.findById(req.params.id);

  if (!item) return res.status(404).json({ msg: "Item not found" });

  if (item.user.toString() !== req.user.id) {
    return res.status(401).json({ msg: "Not authorized" });
  }

  await Item.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted successfully" });
});

module.exports = router;