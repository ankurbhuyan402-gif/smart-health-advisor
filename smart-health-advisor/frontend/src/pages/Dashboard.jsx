import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { PlusCircle, Utensils, Flame, AlertTriangle } from 'lucide-react';

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const { data } = await api.get('/food/dashboard');
        setSummary(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) return <div className="text-center py-10">Loading Dashboard...</div>;

  const chartData = summary?.recentLogs.map((log, i) => ({
    name: `Meal ${summary.recentLogs.length - i}`,
    calories: log.analysis.calories || 0,
  })).reverse() || [];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center bg-white/50 backdrop-blur-md p-6 rounded-3xl border border-white/20 shadow-sm">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Your Dashboard</h1>
          <p className="text-gray-500">Track your daily intake and health recommendations.</p>
        </div>
        <Link to="/add-food" className="flex items-center gap-2 bg-gradient-to-r from-primary-600 to-accent-600 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all font-medium">
          <PlusCircle size={20} />
          Log Food
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass p-6 rounded-3xl">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 bg-red-100 text-red-600 rounded-xl">
              <Flame size={24} />
            </div>
            <h3 className="font-semibold text-gray-700">Today's Calories</h3>
          </div>
          <p className="text-4xl font-bold text-gray-900">{summary?.todayCalories} <span className="text-lg text-gray-500 font-normal">kcal</span></p>
        </div>

        <div className="glass p-6 rounded-3xl">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
              <Utensils size={24} />
            </div>
            <h3 className="font-semibold text-gray-700">Meals Today</h3>
          </div>
          <p className="text-4xl font-bold text-gray-900">{summary?.todayLogsCount} <span className="text-lg text-gray-500 font-normal">logged</span></p>
        </div>

        <div className="glass p-6 rounded-3xl">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 bg-purple-100 text-purple-600 rounded-xl">
              <Activity size={24} />
            </div>
            <h3 className="font-semibold text-gray-700">Total Logs</h3>
          </div>
          <p className="text-4xl font-bold text-gray-900">{summary?.totalLogs} <span className="text-lg text-gray-500 font-normal">all time</span></p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass p-6 rounded-3xl">
          <h3 className="text-xl font-bold mb-6">Recent Calorie Intake</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}/>
                <Bar dataKey="calories" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass p-6 rounded-3xl flex flex-col">
          <h3 className="text-xl font-bold mb-6">Recent Meals Analysis</h3>
          <div className="flex-1 overflow-y-auto space-y-4 pr-2">
            {summary?.recentLogs?.length > 0 ? summary.recentLogs.map((log) => (
              <div key={log._id} className="p-4 border border-gray-100 rounded-2xl bg-white/40 hover:bg-white/60 transition-colors">
                <div className="flex gap-4">
                  {log.imageUrl ? (
                    <img src={log.imageUrl} alt={log.foodName} className="w-16 h-16 rounded-xl object-cover" />
                  ) : (
                    <div className="w-16 h-16 rounded-xl bg-gray-100 flex items-center justify-center text-gray-400">
                      <Utensils />
                    </div>
                  )}
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 capitalize">{log.foodName}</h4>
                    <div className="flex gap-4 text-sm text-gray-500 mt-1">
                      <span>{log.analysis.calories} kcal</span>
                      <span>P: {log.analysis.protein}g</span>
                      <span>C: {log.analysis.carbs}g</span>
                    </div>
                  </div>
                </div>
                {log.analysis.risks?.length > 0 && (
                  <div className="mt-3 p-2 bg-red-50 text-red-700 text-xs rounded-lg flex gap-2 items-start">
                    <AlertTriangle size={14} className="shrink-0 mt-0.5" />
                    <p>{log.analysis.risks.join(', ')}</p>
                  </div>
                )}
              </div>
            )) : (
              <p className="text-gray-500 text-center py-10">No meals logged yet. Time to eat!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
import { Activity } from 'lucide-react';

export default Dashboard;
