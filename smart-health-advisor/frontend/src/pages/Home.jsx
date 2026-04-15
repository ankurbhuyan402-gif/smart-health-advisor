import { Link } from 'react-router-dom';
import { ArrowRight, Apple, HeartPulse, Activity } from 'lucide-react';

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center max-w-4xl mx-auto space-y-12">
      <div className="space-y-6">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 leading-tight">
          AI-Powered <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600">
            Nutrition & Health Advisor
          </span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Take control of your diet. Snap a photo of your meal, and our AI will personalized health analysis, calorie tracking, and customized recommendations based entirely on your unique health profile.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link to="/register" className="px-8 py-4 bg-gray-900 hover:bg-black text-white rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 flex items-center justify-center gap-2">
          Get Started For Free <ArrowRight size={20} />
        </Link>
        <Link to="/login" className="px-8 py-4 bg-white hover:bg-gray-50 text-gray-900 rounded-full font-bold text-lg border border-gray-200 shadow-md transition-all">
          Sign In
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 w-full">
        <div className="glass p-6 rounded-3xl text-left hover:-translate-y-2 transition-transform duration-300">
          <div className="w-12 h-12 bg-primary-100 text-primary-600 flex items-center justify-center rounded-2xl mb-4">
            <Apple size={24} />
          </div>
          <h3 className="text-xl font-bold mb-2">Smart Logging</h3>
          <p className="text-gray-600">Upload a photo or describe your meal. AI instantly calculates calories, macros, and micro-nutrients.</p>
        </div>
        
        <div className="glass p-6 rounded-3xl text-left hover:-translate-y-2 transition-transform duration-300">
          <div className="w-12 h-12 bg-accent-100 text-accent-600 flex items-center justify-center rounded-2xl mb-4">
            <HeartPulse size={24} />
          </div>
          <h3 className="text-xl font-bold mb-2">Health Personalization</h3>
          <p className="text-gray-600">Warnings and benefits are tailored to existing conditions like diabetes or high blood pressure.</p>
        </div>

        <div className="glass p-6 rounded-3xl text-left hover:-translate-y-2 transition-transform duration-300">
          <div className="w-12 h-12 bg-green-100 text-green-600 flex items-center justify-center rounded-2xl mb-4">
            <Activity size={24} />
          </div>
          <h3 className="text-xl font-bold mb-2">Track Progress</h3>
          <p className="text-gray-600">View beautiful dashboard charts detailing your entire intake history to keep you on track.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
