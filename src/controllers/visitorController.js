const Visitor = require('../models/Visitor');

// POST /api/visitors/ping  — increment and return total
const ping = async (req, res, next) => {
  try {
    const doc = await Visitor.findOneAndUpdate(
      {},
      { $inc: { count: 1 } },
      { upsert: true, new: true }
    );
    res.status(200).json({ success: true, count: doc.count });
  } catch (error) {
    next(error);
  }
};

// GET /api/visitors — read without incrementing
const getCount = async (req, res, next) => {
  try {
    const doc = await Visitor.findOne();
    res.status(200).json({ success: true, count: doc ? doc.count : 0 });
  } catch (error) {
    next(error);
  }
};

module.exports = { ping, getCount };
