import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";
import validateRegisterInput from "../utils/validateRegisterInput.js";
import jwt from "jsonwebtoken";
import sendEmail from "../utils/sendEmail.js";
import Profile from "../models/Profile.js";

export const register = async (req, res) => {
  try {
    // Validate input
    const { isValid, errors, missingFields } = validateRegisterInput(req.body);
    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: errors.join(", "),
        missingFields,
      });
    }

    // Check for existing user by email or username
    const existingUser = await User.findOne({
      $or: [
        { email: req.body.email },
        { username: req.body.username },
      ],
    });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User with this email or username already exists",
      });
    }

    // Create user
    const user = await User.create(req.body);

    // Create Profile
    await Profile.create({user: user._id});

    // Generate JWT token
    const token = generateToken(user._id);

    // Set cookie
    res.cookie("token", token, {
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      sameSite: "strict",
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
    });

    // Respond with user (safe object)
    res.status(201).json({
      success: true,
      message: "User created successfully",
      user: user.toSafeObject(),
    });
  } catch (error) {
    console.error(`Register Error: ${error.message}`);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message || "Registration failed",
    });
  }
};

export const login = async (req,res) => {
  try {
    const { email , password } = req.body;

    if(!email || !password){
      return res.status(400).json({
        message: "All Fields are required",
        success: false,
      });
    }

    const user = await User.findOne({ email }).select("+password");
    if(!user){
      return res.status(400).json({
        message: "Invalid Credentials",
        success: false,
      });
    }

    const correctPassword = await user.matchPassword(password);
    if(!correctPassword){
      return res.status(400).json({
        message: "Invalid Credentials",
        success: false,
      });
    }

    const token = generateToken(user._id);
    
    res.cookie(
      "token",
      token,
      {
        maxAge: 7 * 24 * 60 * 60 * 1000,
        sameSite: "strict",
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
      },
    );

    res.status(200).json({
      message: "User login successfully",
      success: true,
      user: user.toSafeObject(),
    })
  } catch (error) {
    console.error(`Login Error: ${error.message}`);
    res.status(500).json({
      message: "Internal Server Error",
      success: false,
      error: error.message || "Login Error",
    });
  }
}

export const logout = async(req,res) => {
  try {
    res.clearCookie("token",{
      sameSite: "strict",
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
    });

    res.status(200).json({
      message: "User logged out successfully",
      success: true,
    });
  } catch (error) {
    console.error(`Logout Error: ${error.message}`);
    res.status(500).json({
      message: "Internal Server Error",
      success: false,
      error: error.message || "Logout Error",
    });
  }
}

export const forgetPassword = async (req, res) => {
  try {
    const { email } = req.body;

  if (!email) {
    return res.status(400).json({
      message: "Email is required",
      success: false,
    });
  }

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(400).json({
      message: "User not found",
      success: false,
    });
  }

  const token = jwt.sign(
    { id: user._id },
    process.env.RESET_TOKEN_SECRET_KEY,
    { expiresIn: "1h" },
  );

  const resetURL = `http://localhost:3000/api/auth/reset-password/${token}`;

  const html = `
  <h3>Reset Your Password</h3>
  <p>You requested a password reset. Click the link below to reset it:</p>
  <a href="${resetURL}" target="_blank" style="color:blue;">Reset Password</a>
  <p>This link will expire in 1 hour.</p>
`;

  await sendEmail({
    to: user.email,
    subject: "Password Reset",
    html,
  });

  res.status(200).json({
    message: "Reset link sent to email successfully",
    success: true,
  });
  } catch (error) {
    console.error(`Forget Password Error: ${error.message}`);
    res.status(500).json({
      message: "Internal Server Error",
      success: false,
      error: error.message || "Forget Password Error"
    })
  }
}

export const resetPassword = async(req,res) => {
  try {
    const { token , password } = req.body;

    if (!token || !password) {
      return res.status(400).json({
        message: "Token and new password are required", 
        success: false 
      });
    }

    const decoded = jwt.verify(token, process.env.RESET_TOKEN_SECRET_KEY);
    const user = await User.findById(decoded.id).select("+password");

    if (!user) {
      return res.status(404).json({ 
        message: "User not found",
        success: false
      });
    }

    user.password = password;
    await user.save();

    res.status(200).json({ 
      message: "Password reset successful",
      success: true
    });
  } catch (error) {
    console.error("Reset Password Error:", error.message);
    res.status(500).json({ 
      message: "Internal Server Error",
      success: false,
      error: error.message || "Invalid or expired token",
    });
  }
}