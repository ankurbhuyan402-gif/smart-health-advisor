import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import toast from 'react-hot-toast';
import { Activity, Thermometer, Droplet, Scale, Ruler } from 'lucide-react';

const ProfileSetup = () => {
  const [formData, setFormData] = useState({
    age: '',
    gender: 'male',
    weight: '',
    height: '',
    bloodPressure: '',
    sugarLevel: '',
    diseases: '',
    activityLevel: 'medium'
  });
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await api.get('/health/profile');
        if (data.age) {
          setFormData({
            age: data.age || '',
            gender: data.gender || 'male',
            weight: data.healthProfile?.weight || '',
            height: data.healthProfile?.height || '',
            bloodPressure: data.healthProfile?.bloodPressure || '',
            sugarLevel: data.healthProfile?.sugarLevel || '',
            diseases: data.healthProfile?.diseases?.join(', ') || '',
            activityLevel: data.healthProfile?.activityLevel || 'medium'
          });
        }
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        diseases: formData.diseases ? formData.diseases.split(',').map(d => d.trim()) : []
      };
      await api.put('/health/profile', payload);
      toast.success('Health profile updated successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    }
  };

  if (isLoading) return <div className="text-center py-10">Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="glass p-8 rounded-3xl relative overflow-hidden">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Health Profile</h2>
        <p className="text-gray-500 mb-8">Tell us about your health so we can personalize your food recommendations.</p>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Age</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 bg-white/50"
              placeholder="e.g. 25"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Gender</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 bg-white/50"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-1"><Scale size={16}/> Weight (kg)</label>
            <input
              type="number"
              name="weight"
              step="0.1"
              value={formData.weight}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 bg-white/50"
              placeholder="e.g. 70.5"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-1"><Ruler size={16}/> Height (cm)</label>
            <input
              type="number"
              name="height"
              value={formData.height}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 bg-white/50"
              placeholder="e.g. 175"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-1"><Activity size={16}/> Blood Pressure</label>
            <input
              type="text"
              name="bloodPressure"
              value={formData.bloodPressure}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 bg-white/50"
              placeholder="e.g. 120/80"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-1"><Droplet size={16}/> Sugar Level (mg/dL)</label>
            <input
              type="number"
              name="sugarLevel"
              value={formData.sugarLevel}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 bg-white/50"
              placeholder="e.g. 95"
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-1"><Thermometer size={16}/> Existing Diseases (comma separated)</label>
            <input
              type="text"
              name="diseases"
              value={formData.diseases}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 bg-white/50"
              placeholder="e.g. Diabetes, Hypertension"
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-medium text-gray-700">Activity Level</label>
            <div className="grid grid-cols-3 gap-4">
              {['low', 'medium', 'high'].map(level => (
                <label key={level} className={`curser-pointer flex items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.activityLevel === level ? 'border-primary-500 bg-primary-50 text-primary-700 font-semibold' : 'border-gray-200 hover:border-primary-200 bg-white/50'}`}>
                  <input
                    type="radio"
                    name="activityLevel"
                    value={level}
                    checked={formData.activityLevel === level}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <span className="capitalize">{level}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 pt-4 border-t border-gray-100 mt-4">
            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-primary-600 to-accent-600 text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
            >
              Save Profile & Continue
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfileSetup;
