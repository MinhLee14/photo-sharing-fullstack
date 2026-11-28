const mongoose = require("mongoose");
require("dotenv").config();

const models = require("../modelData/models.js");

const User = require("../db/userModel.js");
const Photo = require("../db/photoModel.js");
const SchemaInfo = require("../db/schemaInfo.js");

const versionString = "1.0";

async function dbLoad() {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("Successfully connected to MongoDB Atlas!");
    await User.deleteMany({});
    await Photo.deleteMany({});
    await SchemaInfo.deleteMany({});

    const userModels = models.userListModel();
    const users = await User.insertMany(
      userModels.map((user) => ({
        first_name: user.first_name,
        last_name: user.last_name,
        location: user.location,
        description: user.description,
        occupation: user.occupation,
      })),
    );
    const mapFakeId2RealId = new Map(
      userModels.map((user, index) => [user._id, users[index]._id]),
    );
    const photoModels = userModels.flatMap((user) =>
      models.photoOfUserModel(user._id),
    );

    await Photo.insertMany(
      photoModels.map((photo) => ({
        file_name: photo.file_name,
        date_time: photo.date_time,
        user_id: mapFakeId2RealId.get(photo.user_id),
        comments: (photo.comments || []).map((comment) => ({
          comment: comment.comment,
          date_time: comment.date_time,
          user_id: mapFakeId2RealId.get(comment.user._id),
        })),
      })),
    );

    await SchemaInfo.create({ version: versionString });
    console.log("Database seed completed.");
  } catch (error) {
    console.error("Unable to load database:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

dbLoad();
