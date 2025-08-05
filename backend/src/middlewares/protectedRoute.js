import User from "../models/User.js";
import jwt from "jsonwebtoken";

const protectedRoute = async(req,res,next) => {
  try {
    const token = req.cookies.token;
    
    if(!token){
      return res.status(401).json({
        message: "Token not found",
        success: false,
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    if(!decoded){
      return res.status(400).json({
        message: "Token not valid",
        success: false,
      });
    }

    const user = await User.findById(decoded.userId);

    if(!user){
      return res.status(404).json({
        message: "Not user found",
        success: false,
      });
    }

    req.user = user;
  
    next();
  } catch (error) {
    console.error(`Protected Route Error: ${error.message}`);
    res.status(500).json({
      message: "Internal Server Error",
      success: false,
      error: error.message || "Protected Route Error",
    });
  }
}

export default protectedRoute