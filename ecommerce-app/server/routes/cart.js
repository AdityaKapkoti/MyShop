const express = require("express");
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


router.get("/", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user).populate("cart.item");
    res.json({ success: true, cart: user.cart }); 
  } catch (error) {
    res.status(500).json({ success: false, message: "Error fetching cart" });
  }
});


router.post("/add", authMiddleware, async (req, res) => {
  try {
    const { itemId, quantity } = req.body;
    const user = await User.findById(req.user);

    const itemIndex = user.cart.findIndex(c => c.item.toString() === itemId);
    if (itemIndex >= 0) {
      user.cart[itemIndex].quantity += quantity;
    } else {
      user.cart.push({ item: itemId, quantity });
    }

    await user.save();
    const populatedCart = await User.findById(req.user).populate("cart.item");
    res.json({ success: true, cart: populatedCart.cart }); 
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error adding to cart" });
  }
});


router.post("/remove", authMiddleware, async (req, res) => {
  try {
    const { itemId } = req.body;
    const user = await User.findById(req.user);

    user.cart = user.cart.filter(c => c.item.toString() !== itemId);
    await user.save();

    const populatedCart = await User.findById(req.user).populate("cart.item");
    res.json({ success: true, cart: populatedCart.cart });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error removing item from cart" });
  }
});

module.exports = router;
