const MenuItem = require("../models/MenuItem");
const seedMenuItems = require("../data/menuSeed");

const seedIfNeeded = async () => {
  const count = await MenuItem.countDocuments();

  if (count === 0) {
    await MenuItem.insertMany(seedMenuItems);
  }
};

const getMenuItems = async (req, res) => {
  try {
    await seedIfNeeded();

    const { search = "", category = "" } = req.query;
    const filters = {};

    if (category) {
      filters.category = category;
    }

    if (search) {
      filters.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    const items = await MenuItem.find(filters).sort({ featured: -1, rating: -1, name: 1 });

    res.status(200).json({ success: true, items });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getMenuItems,
};