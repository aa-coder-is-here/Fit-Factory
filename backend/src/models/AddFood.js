import mongoose from "mongoose"

const addFoodSchema = new mongoose.Schema({
  foodName: {
    type: String,
    required: [true,"Food Title is required"],
    trim: true
  },
  quantity: {
    amount: {
      type: Number,
      required: [true, "Quantity amount is required"],
      min: [0,"Quantity cannot be negative"],
    },
    unit: {
      type: String,
      enum: ["g", "ml", "piece", "cup", "tbsp", "tsp","kg"],
      default: "g",
    }
  },
  calories: {
    type: Number,
    default: 0,
    min: 0,
  },
  carbs: {
    type: Number,
    default: 0,
    min: 0,
  },
  fats: {
    type: Number,
    default: 0,
    min: 0,
  },
  protein: {
    type: Number,
    default: 0,
    min: 0,
  },
  sodium: {
    type: Number,
    default: 0,
    min: 0,
  },
  sugar: {
    type: Number,
    default: 0,
    min: 0,
  }
},{timestamps: true});

const AddFood = mongoose.model("AddFood", addFoodSchema);

export default AddFood