import FoodLog from '../models/FoodLog.js';
import User from '../models/User.js';
import { analyzeFoodWithAI } from '../services/aiService.js';
import fs from 'fs';

// @desc    Analyze and log food
// @route   POST /api/food/analyze
// @access  Private
export const analyzeAndLogFood = async (req, res) => {
  try {
    const { text } = req.body;
    let imagePath = null;
    let imageUrl = null;

    if (req.file) {
      imagePath = req.file.path;
      // In a real app, you would upload this to S3/Cloudinary and get a URL.
      // Here we will just use the local path for the API.
      imageUrl = `/uploads/${req.file.filename}`;
    }

    if (!text && !imagePath) {
      return res.status(400).json({ message: 'Please provide text description or an image' });
    }

    const user = await User.findById(req.user._id);

    // AI Analysis
    const analysis = await analyzeFoodWithAI(text, imagePath, user.healthProfile);

    // Save to FoodLog
    const foodLog = await FoodLog.create({
      user: req.user._id,
      foodName: analysis.foodName || text || 'Unknown',
      imageUrl: imageUrl,
      analysis: {
        calories: analysis.calories,
        protein: analysis.protein,
        carbs: analysis.carbs,
        fats: analysis.fats,
        benefits: analysis.benefits,
        risks: analysis.risks,
        recommendedQuantity: analysis.recommendedQuantity,
        bestTimeToConsume: analysis.bestTimeToConsume
      }
    });

    // Cleanup local file if needed
    // if (imagePath) fs.unlinkSync(imagePath);

    res.status(201).json(foodLog);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user food logs
// @route   GET /api/food/history
// @access  Private
export const getFoodHistory = async (req, res) => {
  try {
    const logs = await FoodLog.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get dashboard summary
// @route   GET /api/food/dashboard
// @access  Private
export const getDashboardSummary = async (req, res) => {
  try {
    const logs = await FoodLog.find({ user: req.user._id }).sort({ createdAt: -1 });
    
    // Calculate totals or daily averages here
    // For simplicity, we just return the logs and frontend can calculate
    // Or we do basic summation for today
    const startOfToday = new Date();
    startOfToday.setHours(0,0,0,0);

    const todayLogs = logs.filter(log => log.createdAt >= startOfToday);
    const todayCalories = todayLogs.reduce((acc, log) => acc + (log.analysis.calories || 0), 0);

    res.json({
      totalLogs: logs.length,
      todayLogsCount: todayLogs.length,
      todayCalories,
      recentLogs: logs.slice(0, 5) // Last 5
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
