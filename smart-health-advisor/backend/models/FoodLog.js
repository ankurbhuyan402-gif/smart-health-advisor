import mongoose from 'mongoose';

const foodLogSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  foodName: { type: String },
  imageUrl: { type: String },
  analysis: {
    calories: { type: Number },
    protein: { type: Number }, // grams
    carbs: { type: Number }, // grams
    fats: { type: Number }, // grams
    benefits: [{ type: String }],
    risks: [{ type: String }],
    recommendedQuantity: { type: String },
    bestTimeToConsume: { type: String }
  }
}, { timestamps: true });

const FoodLog = mongoose.model('FoodLog', foodLogSchema);
export default FoodLog;
