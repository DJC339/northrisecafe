module.exports = {
  categories: [
    { id: "coffee", label: "Coffee" },
    { id: "tea", label: "Tea" },
    { id: "pastries", label: "Pastries" },
    { id: "breakfast", label: "Breakfast" },
    { id: "lunch", label: "Lunch" },
    { id: "seasonal", label: "Seasonal" }
  ],
  items: [
    {
      name: "Espresso",
      category: "coffee",
      note: "Seasonal single-origin shot with bright citrus and cocoa notes.",
      prices: [
        { label: "Single", amount: 3.5 },
        { label: "Double", amount: 4.5 }
      ],
      tags: ["gf", "vegetarian"]
    },
    {
      name: "Vanilla Oat Latte",
      category: "coffee",
      note: "House vanilla syrup, oat milk, double shot espresso.",
      prices: [
        { label: "12 oz", amount: 5.25 },
        { label: "16 oz", amount: 5.95 }
      ],
      tags: ["vegan"]
    },
    {
      name: "Cold Brew",
      category: "coffee",
      note: "18-hour brew, chocolate finish, served over clear ice.",
      prices: [
        { label: "12 oz", amount: 4.5 },
        { label: "16 oz", amount: 5.0 }
      ],
      tags: ["vegan", "gf"]
    },
    {
      name: "Jasmine Green",
      category: "tea",
      note: "Whole-leaf green tea scented with jasmine blossoms.",
      prices: [
        { label: "12 oz", amount: 3.75 },
        { label: "16 oz", amount: 4.25 }
      ],
      tags: ["vegan", "gf"]
    },
    {
      name: "Masala Chai",
      category: "tea",
      note: "Spiced black tea, steamed milk, honey optional.",
      prices: [
        { label: "12 oz", amount: 4.75 },
        { label: "16 oz", amount: 5.25 }
      ],
      tags: ["gf"]
    },
    {
      name: "Almond Croissant",
      category: "pastries",
      note: "Buttery laminated dough with almond frangipane filling.",
      prices: [{ label: "Each", amount: 4.25 }],
      tags: ["vegetarian"]
    },
    {
      name: "Blueberry Muffin",
      category: "pastries",
      note: "Meyer lemon zest, streusel top, baked daily.",
      prices: [{ label: "Each", amount: 3.75 }],
      tags: ["vegetarian"]
    },
    {
      name: "Avocado Toast",
      category: "breakfast",
      note: "Heirloom tomato, chili flakes, multigrain sourdough.",
      prices: [{ label: "Plate", amount: 9.5 }],
      tags: ["vegan"]
    },
    {
      name: "Granola Parfait",
      category: "breakfast",
      note: "House granola, Greek yogurt, seasonal fruit, honey.",
      prices: [{ label: "Bowl", amount: 7.25 }],
      tags: ["vegetarian"]
    },
    {
      name: "Roast Chicken Sandwich",
      category: "lunch",
      note: "Herb aioli, pickled onions, arugula, ciabatta.",
      prices: [{ label: "Plate", amount: 12.5 }],
      tags: []
    },
    {
      name: "Grain Bowl",
      category: "lunch",
      note: "Farro, roasted vegetables, tahini dressing, seeds.",
      prices: [{ label: "Bowl", amount: 11.5 }],
      tags: ["vegan"]
    },
    {
      name: "Maple Cardamom Latte",
      category: "seasonal",
      note: "Maple syrup, cardamom, microfoam; limited roast.",
      prices: [
        { label: "12 oz", amount: 5.5 },
        { label: "16 oz", amount: 6.0 }
      ],
      tags: ["gf"]
    },
    {
      name: "Spiced Apple Cider",
      category: "seasonal",
      note: "Local apples, mulling spices, orange peel.",
      prices: [
        { label: "12 oz", amount: 4.75 },
        { label: "16 oz", amount: 5.25 }
      ],
      tags: ["vegan", "gf"]
    }
  ]
};
