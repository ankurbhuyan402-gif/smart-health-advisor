import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  age: { type: Number },
  gender: { type: String },
  healthProfile: {
    weight: { type: Number }, // kg
    height: { type: Number }, // cm
    bloodPressure: { type: String }, // e.g., '120/80'
    sugarLevel: { type: Number }, // mg/dL
    diseases: [{ type: String }],
    activityLevel: { type: String, enum: ['low', 'medium', 'high'] }
  }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);
export default User;
