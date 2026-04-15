import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import toast from 'react-hot-toast';
import { Upload, Type, Image as ImageIcon, Sparkles, CheckCircle2 } from 'lucide-react';

const AddFood = () => {
  const [tab, setTab] = useState('text'); // text or image
  const [text, setText] = useState('');
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const navigate = useNavigate();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (tab === 'text' && !text) {
      return toast.error('Please enter food details');
    }
    if (tab === 'image' && !image) {
      return toast.error('Please select an image');
    }

    setIsAnalyzing(true);
    try {
      const formData = new FormData();
      if (tab === 'text') formData.append('text', text);
      if (tab === 'image') formData.append('image', image);

      // Tell backend it's form data
      const { data } = await api.post('/food/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      setAnalysisResult(data);
      toast.success('Food analyzed successfully!');
    } catch (error) {
      toast.error('Failed to analyze food');
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {!analysisResult ? (
        <div className="glass p-8 rounded-3xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2 whitespace-pre-wrap">Log & Analyze Meal</h2>
            <p className="text-gray-500">Provide a description or upload a photo to get AI-powered insights.</p>
          </div>

          <div className="flex justify-center gap-4 mb-8">
            <button
              onClick={() => setTab('text')}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${tab === 'text' ? 'bg-primary-600 text-white shadow-lg' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              <Type size={18} /> Manual Text
            </button>
            <button
              onClick={() => setTab('image')}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${tab === 'image' ? 'bg-primary-600 text-white shadow-lg' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              <ImageIcon size={18} /> Upload Image
            </button>
          </div>

          <form onSubmit={handleAnalyze} className="max-w-md mx-auto">
            {tab === 'text' ? (
              <div className="space-y-4">
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="w-full min-h-[150px] p-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary-500 bg-white/50 text-lg resize-none"
                  placeholder="e.g., I ate 2 slices of pepperoni pizza and a bowl of salad with ranch dressing..."
                />
              </div>
            ) : (
              <div className="space-y-4 border-2 border-dashed border-gray-300 rounded-2xl p-8 hover:bg-gray-50/50 transition-colors text-center relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                {!preview ? (
                  <div className="flex flex-col items-center gap-4 text-gray-500">
                    <div className="p-4 bg-gray-100 rounded-full">
                      <Upload size={32} />
                    </div>
                    <p>Click or drag image to upload.</p>
                  </div>
                ) : (
                  <div className="relative">
                    <img src={preview} alt="Preview" className="mx-auto h-48 object-cover rounded-xl shadow-sm" />
                    <button type="button" onClick={() => {setImage(null); setPreview(null)}} className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full text-xs hover:bg-red-600 z-10 transition-colors pointer-events-auto">x</button>
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={isAnalyzing}
              className="mt-8 w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-primary-600 to-accent-600 text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-70 disabled:filter-none"
            >
              {isAnalyzing ? (
                <><Sparkles className="animate-pulse" /> Analyzing with AI...</>
              ) : (
                <><Sparkles /> Analyze My Meal</>
              )}
            </button>
          </form>
        </div>
      ) : (
        <div className="glass p-8 rounded-3xl animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-green-100 text-green-600 p-2 rounded-full">
              <CheckCircle2 size={32} />
            </div>
            <div>
              <h2 className="text-2xl font-bold capitalize">{analysisResult.foodName}</h2>
              <p className="text-gray-500">Successfully logged and analyzed.</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="p-4 bg-gray-50 rounded-2xl text-center">
              <p className="text-gray-500 text-sm mb-1">Calories</p>
              <p className="text-2xl font-bold">{analysisResult.analysis.calories}</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl text-center">
              <p className="text-gray-500 text-sm mb-1">Protein</p>
              <p className="text-2xl font-bold">{analysisResult.analysis.protein}g</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl text-center">
              <p className="text-gray-500 text-sm mb-1">Carbs</p>
              <p className="text-2xl font-bold">{analysisResult.analysis.carbs}g</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl text-center">
              <p className="text-gray-500 text-sm mb-1">Fats</p>
              <p className="text-2xl font-bold">{analysisResult.analysis.fats}g</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-green-50 rounded-3xl border border-green-100">
              <h3 className="font-bold text-green-800 mb-3 text-lg">Health Benefits</h3>
              <ul className="space-y-2">
                {analysisResult.analysis.benefits?.map((b, i) => (
                  <li key={i} className="flex gap-2 text-green-700">
                    <span className="shrink-0">•</span> {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-6 bg-red-50 rounded-3xl border border-red-100">
              <h3 className="font-bold text-red-800 mb-3 text-lg">Risks & Warnings</h3>
              <ul className="space-y-2">
                {analysisResult.analysis.risks?.map((r, i) => (
                  <li key={i} className="flex gap-2 text-red-700">
                    <span className="shrink-0">•</span> {r}
                  </li>
                ))}
                {!analysisResult.analysis.risks?.length && <li className="text-red-700">None detected based on your profile!</li>}
              </ul>
            </div>
          </div>

          <div className="mt-6 flex justify-between items-center px-4 py-4 bg-primary-50 rounded-2xl border border-primary-100">
             <div className="flex gap-8">
               <div>
                  <span className="block text-sm text-primary-600 font-semibold mb-1">Recommended Qty</span>
                  <span className="text-gray-900 font-medium">{analysisResult.analysis.recommendedQuantity}</span>
               </div>
               <div>
                  <span className="block text-sm text-primary-600 font-semibold mb-1">Best Time</span>
                  <span className="text-gray-900 font-medium">{analysisResult.analysis.bestTimeToConsume}</span>
               </div>
             </div>
          </div>

          <div className="mt-8 text-center">
             <button onClick={() => navigate('/dashboard')} className="px-6 py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-800 font-medium transition-colors">
               Back to Dashboard
             </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddFood;
