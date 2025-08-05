import AddFood from "../models/AddFood.js";
import DailyFoodTrack from "../models/DailyFoodTrack.js";
import calculateTotalCal from "../utils/calculateTotalCal.js";

export const addFoodItem = async (req, res) => {
  try {
    const {
      foodName,
      quantity,
      calories,
      carbs,
      fats,
      protein,
      sodium,
      sugar,
    } = req.body;

    if (!foodName || !quantity?.amount) {
      return res.status(400).json({
        message: "Please provide food name and quantity",
        success: false,
      });
    }

    const foodItem = await AddFood.create({
      foodName,
      quantity,
      calories,
      carbs,
      fats,
      protein,
      sodium,
      sugar,
    });

    res.status(200).json({
      message: "Food item added successfully",
      success: true,
      foodItem,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Something went wrong",
      success: false,
      error: error.message,
    });
  }
}

export const getFoodItems = async (req, res) => {
  try {
    const foodItems = await AddFood.find();
    const totals = await AddFood.countDocuments();

    res.status(200).json({
      message: "All foods fetched successfully",
      success: true,
      totals,
      foodItems,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

export const searchFoodItem = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({
        message: "Please enter a query to search",
        success: false,
      });
    }

    const foodItems = await AddFood.find({
      foodName: { $regex: query, $options: "i" },
    });

    res.status(200).json({
      message: "Search results fetched successfully",
      success: true,
      foodItems,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

export const deleteFoodItem = async(req,res) => {
  try {
    const { id } = req.params;

    const foodItem = await AddFood.findByIdAndDelete(id);

    if(!foodItem){
      return res.status(404).json({
        message: "Food item not found",
        success: false,
      });
    }

    res.status(200).json({
      message: "Food item deleted successfully",
      success: true,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

export const addFoodMeal = async(req,res) => {
  try {
    const { date , mealType , foodId } = req.body;
    const { id : userId } = req.user;

    if(!date || !mealType || !foodId){
      return res.status(400).json({ 
        message: "Please fill all the fields"
      });
    }

    const foodItem = await AddFood.findById(foodId);
    if(!foodItem){
      return res.status(404).json({ 
        message: "Food item not found"
      });
    }

    let dailyRecord = await DailyFoodTrack.findOne({
      user: userId,
      date,
    });

    if(!dailyRecord){
      dailyRecord = new DailyFoodTrack({
        user: userId,
        date,
        meals: [{ mealType , items: [foodId] }],
      })
    }else{
      const meal = dailyRecord.meals.find((m) => m.mealType === mealType);

      if(meal){
        meal.items.push(foodId);
      }else{
        dailyRecord.meals.push({ mealType, items: [foodId] });
      }
    }

        const allItems = dailyRecord.meals.flatMap(m => m.items);
    dailyRecord.totals = await calculateTotalCal(allItems);

    await dailyRecord.save();
    res.status(200).json({ success: true, data: dailyRecord });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

export const deleteFoodMeal = async(req,res) => {
  try {
    const { date , mealType , foodId } = req.body;
    const { id : userId } = req.user;

    const dailyRecord = await DailyFoodTrack.findOne({
      user: userId,
      date,
    });
    
    if(!dailyRecord){
      return res.status(404).json({ 
        success: false,
        message: "Daily food record not found"
      })
    }

    const meals = dailyRecord.meals.find((m) => m.mealType === mealType);

    if(!meals){
      return res.status(404).json({ 
        success: false,
        message: "Meal not found"
      })
    }

    meals.items = meals.items.filter((id) => id.toString() !== foodId);

    const allItems = dailyRecord.meals.flatMap(m => m.items);
    dailyRecord.totals = await calculateTotalCal(allItems);

    await dailyRecord.save();
    res.status(200).json({
      message: "Food deleted successfully",
      success: true,
      dailyRecord,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

export const getFoodMeals = async(req,res) => {
  try {
    const { date } = req.params;
    const { id: userId } = req.user;

    const dailyRecord = await DailyFoodTrack.findOne({
      user: userId,
      date,
    }).populate("meals.items", "foodName quantity calories carbs protein fats sodium sugar");

    if(!dailyRecord){
      return res.status(404).json({ 
        success: false,
        message: "Daily food record not found"
      })
    }

    res.status(200).json({
      message: "Daily food record found",
      success: true,
      dailyRecord,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
}