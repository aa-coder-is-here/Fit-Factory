import mongoose from "mongoose";

const dailyFoodTrackSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: [true, "User ID is required"],
    index: true
  },
  date: {
    type: Date,
    required: true,
    index: true
  },
  meals: [
    {
      mealType: {
        type: String,
        enum: ["breakfast", "lunch", "dinner", "snacks"],
        required: true
      },
      items: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "AddFood"
        }
      ]
    }
  ],
  totals: {
    calories: { type: Number, default: 0 },
    protein: { type: Number, default: 0 },
    carbs: { type: Number, default: 0 },
    fats: { type: Number, default: 0 },
    sodium: { type: Number, default: 0 },
    sugar: { type: Number, default: 0 }
  }
}, { timestamps: true });

dailyFoodTrackSchema.index({ user: 1, date: 1 }, { unique: true });

const DailyFoodTrack = mongoose.model("DailyFoodTrack", dailyFoodTrackSchema);
export default DailyFoodTrack;
