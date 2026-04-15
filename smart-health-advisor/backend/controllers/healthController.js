import User from '../models/User.js';

// @desc    Get user health profile
// @route   GET /api/health/profile
// @access  Private
export const getHealthProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      res.json({
        age: user.age,
        gender: user.gender,
        healthProfile: user.healthProfile
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update user health profile
// @route   PUT /api/health/profile
// @access  Private
export const updateHealthProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      user.age = req.body.age || user.age;
      user.gender = req.body.gender || user.gender;
      
      const prevProfile = user.healthProfile || {};
      user.healthProfile = {
        weight: req.body.weight || prevProfile.weight,
        height: req.body.height || prevProfile.height,
        bloodPressure: req.body.bloodPressure || prevProfile.bloodPressure,
        sugarLevel: req.body.sugarLevel || prevProfile.sugarLevel,
        diseases: req.body.diseases || prevProfile.diseases || [],
        activityLevel: req.body.activityLevel || prevProfile.activityLevel
      };

      const updatedUser = await user.save();

      res.json({
        message: 'Profile updated successfully',
        healthProfile: updatedUser.healthProfile
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
