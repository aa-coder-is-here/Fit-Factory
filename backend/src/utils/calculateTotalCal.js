import AddFood from "../models/AddFood.js"

const calculateTotalCal = async(mealItemsIds) => {
  const items = await AddFood.find({ _id: { $in: mealItemsIds } });

  return items.reduce((acc, item) => {
    acc.calories += item.calories || 0;
    acc.protein += item.protein || 0;
    acc.carbs += item.carbs || 0;
    acc.fats += item.fats || 0;
    acc.sodium += item.sodium || 0;
    acc.sugar += item.sugar || 0;
    return acc;
  }, {
    calories: 0,
    protein: 0,
    carbs: 0,
    fats: 0,
    sodium: 0,
    sugar: 0,
  });
}

export default calculateTotalCal