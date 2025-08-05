import Profile from "../models/Profile.js";
import User from "../models/User.js";
import cloudinary from "../config/cloudinary.js";

export const getProfile = async(req,res) => {
  try {
    const { username } = req.user;

    const user = await User.findOne({ username });

    if(!user){
      return res.status(404).json({
        message: "User not found",
        success: false,
      });
    }

    const profile = await Profile.findOne({ user: user._id }).populate("user", "username age gender createdAt");

    if(!profile){
      return res.status(404).json({
        message: "Profile not found",
        success: false,
      });
    }

    res.status(200).json({
      message: "User Profile get successfully",
      success: true,
      profile,
    });
  } catch (error) {
    console.error(`Error in fetching profile: ${error.message}`);
    res.status(500).json({
      message: "Internal Server Error",
      success: false,
      error: error.message || "Error in fetching profile",
    });
  }
}

export const updateProfile = async(req,res) => {
  try {
    const { title , aboutMe , shapeIWant , myInspirations } = req.body;
    const { id : userId } = req.user;

    if (!userId) {
      return res.status(401).json({
        message: "Unauthorized access",
        success: false,
      });
    }

    const profile = await Profile.findOneAndUpdate(
      {user: userId},
      {
        title,
        aboutMe,
        shapeIWant,
        myInspirations: Array.isArray(myInspirations) ? myInspirations : [],
      },
      {new: true , runValidators: true},
    );

    res.status(200).json({
      message: "Profile Update successfully",
      success: true,
      profile,
    })
  } catch (error) {
    console.error(`Updating Profile Error: ${error.message}`);
    res.status(500).json({
      message: "Internal Server Error",
      success: false,
      error: error.message || "Updating Profile Error",
    });
  }
}

export const uploadProfileImage =  async (req, res) => {
  try {
    const file = req.file;
    const userId = req.user?.id;

    if (!file || !userId) {
      return res.status(400).json({
        success: false,
        message: "Missing file or user ID",
      });
    }

    // Get the user's profile
    const profile = await Profile.findOne({ user: userId });

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    // Delete previous image from Cloudinary if it exists
    if (profile.profilePic?.public_id) {
      await cloudinary.uploader.destroy(profile.profilePic.public_id);
    }

    // Upload new image to Cloudinary
    const uploadedImage = await cloudinary.uploader.upload(file.path, {
      folder: "fitness-profiles",
    });

    // Update profile with new image
    profile.profilePic = {
      public_id: uploadedImage.public_id,
      url: uploadedImage.secure_url,
    };

    await profile.save();

    res.status(200).json({
      success: true,
      message: "Profile image updated successfully",
      profile,
    });
  } catch (error) {
    console.error("Error updating profile image:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
}