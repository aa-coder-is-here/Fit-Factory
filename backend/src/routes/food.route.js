import express from "express";
import protectedRoute from "../middlewares/protectedRoute.js";
import AddFood from "../models/AddFood.js";
import DailyFoodTrack from "../models/DailyFoodTrack.js";
import {
  addFoodItem,
  addFoodMeal,
  deleteFoodItem,
  deleteFoodMeal,
  getFoodItems,
  getFoodMeals,
  searchFoodItem,
} from "../controllers/food.controller.js";

const router = express.Router();

router.use(protectedRoute);

// Food Meals
router.post("/add-food-meal", addFoodMeal);
router.delete("/delete-food-meal", deleteFoodMeal);

// Food items
router.post("/add-food", addFoodItem);
router.get("/get-all-foods", getFoodItems);
router.get("/search", searchFoodItem);

router.get("/:date", getFoodMeals);
router.delete("/delete-food/:id", deleteFoodItem);

export default router;
