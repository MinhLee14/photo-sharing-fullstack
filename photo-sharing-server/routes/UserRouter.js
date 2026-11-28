const express = require("express");
const User = require("../db/userModel");
const router = express.Router();

const isUserId = (id) => /^[0-9a-fA-F]{24}$/.test(id);

router.get("/list", async (request, response) => {
  try {
    const users = await User.find()
      .select("_id first_name last_name")
      .lean();
    response.json(users);
  } catch (error) {
    console.error("Unable to fetch users:", error);
    response.status(500).json({ message: "Unable to fetch users." });
  }
});

router.get("/:id", async (request, response) => {
  const { id } = request.params;
  if (!isUserId(id)) {
    return response.status(400).json({ message: "Invalid user ID." });
  }

  try {
    const user = await User.findById(id)
      .select("_id first_name last_name location description occupation")
      .lean();
    if (!user) {
      return response
        .status(400)
        .json({ message: `No user exists with ID ${id}.` });
    }
    return response.json(user);
  } catch (error) {
    console.error("Unable to fetch user:", error);
    return response.status(500).json({ message: "Unable to fetch user." });
  }
});

module.exports = router;