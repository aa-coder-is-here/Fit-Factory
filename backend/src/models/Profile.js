import mongoose from "mongoose"

const profileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: [true, 'User ID is required'],
  },
  title: {
    type: String,
    default: "",
    trim: true,
  },
  profilePic: {
    public_id: {
      type: String,
      default: "",
    },
    url: {
      type: String,
      default: "",
    }
  },
  aboutMe: {
    type: String,
    default: "",
    trim: true,
  },
  shapeIWant: {
    type: String,
    default: "",
    trim: true,
  },
  myInspirations: {
    type: [String],
    default: [],
    validate: {
      validator: function(arr) {
        return arr.every((str) => typeof(str) === "string" && str.trim() !== "");
      },
      message: "Inspiration point must be non-empty strings",
    },
  },
}, {timestamps: true});

const Profile = mongoose.model("Profile", profileSchema);

export default Profile