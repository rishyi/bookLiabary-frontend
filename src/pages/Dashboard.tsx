import { Link } from "react-router-dom";
import {
  PieChart, Pie, Cell,
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer
} from 'recharts';

const pieData = [
  { name: 'Fiction', value: 400 },
  { name: 'Science', value: 300 },
  { name: 'History', value: 300 },
  { name: 'Technology', value: 200 },
];

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff6b6b'];

const lineData = [
  { month: 'Jan', lends: 30 },
  { month: 'Feb', lends: 45 },
  { month: 'Mar', lends: 20 },
  { month: 'Apr', lends: 60 },
  { month: 'May', lends: 80 },
  { month: 'Jun', lends: 65 },
];

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-700 text-white overflow-auto py-8 px-6 space-y-10">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold text-teal-400">📖 Library Dashboard</h1>
        <p className="text-gray-300">Overview of system statistics and operations</p>
      </div>


      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pie Chart */}
        <div className="bg-gray-800 p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold mb-4 text-purple-300">Book Categories</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart */}
        <div className="bg-gray-800 p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold mb-4 text-cyan-300">Monthly Lending Stats</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={lineData}>
              <XAxis dataKey="month" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip />
              <Line type="monotone" dataKey="lends" stroke="#00d2d3" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Other Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link to="/dashboard/readers" className="bg-gray-800 hover:bg-gray-700 transition rounded-2xl p-6 flex items-center gap-4 shadow-lg">
          <div className="text-4xl text-green-400">👥</div>
          <div>
            <h2 className="text-xl font-semibold">Readers</h2>
            <p className="text-gray-400 text-sm">Handle reader registrations and profiles</p>
          </div>
        </Link>

        <Link to="/dashboard/notifications" className="bg-gray-800 hover:bg-gray-700 transition rounded-xl p-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-pink-400">🔔 Notifications</h2>
            <p className="text-gray-400 text-sm">Remind readers via email</p>
          </div>
          <span className="text-xl">➡️</span>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
