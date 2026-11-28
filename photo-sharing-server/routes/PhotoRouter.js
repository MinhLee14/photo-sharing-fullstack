const express = require("express");
const User = require("../db/userModel");
const Photo = require("../db/photoModel");
const router = express.Router();

const isUserId = (id) => /^[0-9a-fA-F]{24}$/.test(id);

router.get("/:id", async (request, response) => {
  const { id } = request.params;
  if (!isUserId(id)) {
    return response.status(400).json({ message: "Invalid user ID." });
  }

  try {
    const [user, photos] = await Promise.all([
      User.findById(id).select("_id").lean(),
      Photo.find({ user_id: id })
        .select("_id user_id comments file_name date_time")
        .sort({ date_time: -1 })
        .populate({
          path: "comments.user_id",
          model: User,
          select: "_id first_name last_name",
        })
        .lean(),
    ]);

    if (!user) {
      return response
        .status(400)
        .json({ message: `No user exists with ID ${id}.` });
    }

    return response.json(
      photos.map((photo) => ({
        _id: photo._id,
        user_id: photo.user_id,
        comments: (photo.comments || []).map((comment) => ({
          _id: comment._id,
          comment: comment.comment,
          date_time: comment.date_time,
          user: comment.user_id
            ? {
                _id: comment.user_id._id,
                first_name: comment.user_id.first_name,
                last_name: comment.user_id.last_name,
              }
            : null,
        })),
        file_name: photo.file_name,
        date_time: photo.date_time,
      })),
    );
  } catch (error) {
    console.error("Unable to fetch photos:", error);
    return response.status(500).json({ message: "Unable to fetch photos." });
  }
});

module.exports = router;
