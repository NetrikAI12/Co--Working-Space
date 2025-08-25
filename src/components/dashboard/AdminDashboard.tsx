import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import {
  TrendingUp,
  Users,
  Calendar,
  DollarSign,
  Building,
  Star,
  Activity,
  AlertTriangle
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

// Mock data
const dashboardStats = [
  { name: 'Total Revenue', value: '$45,230', change: '+12.5%', changeType: 'positive', icon: DollarSign },
  { name: 'Active Bookings', value: '2,350', change: '+5.4%', changeType: 'positive', icon: Calendar },
  { name: 'Registered Users', value: '8,492', change: '+8.2%', changeType: 'positive', icon: Users },
  { name: 'Occupancy Rate', value: '73.5%', change: '-2.1%', changeType: 'negative', icon: Building }
];

const revenueData = [
  { name: 'Jan', revenue: 4000, bookings: 240 },
  { name: 'Feb', revenue: 3000, bookings: 198 },
  { name: 'Mar', revenue: 2000, bookings: 180 },
  { name: 'Apr', revenue: 2780, bookings: 220 },
  { name: 'May', revenue: 1890, bookings: 150 },
  { name: 'Jun', revenue: 2390, bookings: 210 },
  { name: 'Jul', revenue: 3490, bookings: 280 }
];

const spaceTypeData = [
  { name: 'Meeting Rooms', value: 45, color: '#3B82F6' },
  { name: 'Hot Desks', value: 30, color: '#10B981' },
  { name: 'Private Offices', value: 15, color: '#F59E0B' },
  { name: 'Event Spaces', value: 10, color: '#EF4444' }
];

const recentBookings = [
  {
    id: '1',
    user: 'John Doe',
    space: 'Executive Meeting Room',
    date: '2024-01-25',
    time: '09:00-11:00',
    status: 'confirmed',
    amount: 150
  },
  {
    id: '2',
    user: 'Sarah Wilson',
    space: 'Hot Desk #12',
    date: '2024-01-25',
    time: '08:00-17:00',
    status: 'checked_in',
    amount: 35
  },
  {
    id: '3',
    user: 'Mike Johnson',
    space: 'Private Office Suite',
    date: '2024-01-26',
    time: 'All Day',
    status: 'pending',
    amount: 200
  }
];

export const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'bookings' | 'spaces' | 'users' | 'analytics'>('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'bookings', label: 'Bookings', icon: Calendar },
    { id: 'spaces', label: 'Spaces', icon: Building },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'analytics', label: 'Analytics', icon: BarChart }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Monitor your office space booking platform performance and manage operations.
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-8">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`
                  flex items-center py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors
                  ${activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }
                `}
              >
                <Icon className="h-4 w-4 mr-2" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dashboardStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.name}
                  whileHover={{ y: -2 }}
                  className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                      <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                      <div className={`flex items-center mt-2 text-sm ${
                        stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        <TrendingUp className="h-4 w-4 mr-1" />
                        {stat.change}
                      </div>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <Icon className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Revenue Chart */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Revenue & Bookings Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Bar yAxisId="left" dataKey="revenue" fill="#3B82F6" name="Revenue ($)" />
                  <Line yAxisId="right" type="monotone" dataKey="bookings" stroke="#10B981" name="Bookings" />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            {/* Space Type Distribution */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Space Type Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={spaceTypeData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {spaceTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Bookings */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Recent Bookings</h3>
                <Button size="sm" variant="outline">View All</Button>
              </div>
              <div className="space-y-4">
                {recentBookings.map((booking) => (
                  <div key={booking.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{booking.user}</p>
                      <p className="text-sm text-gray-600">{booking.space}</p>
                      <p className="text-xs text-gray-500">
                        {booking.date} • {booking.time}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold text-gray-900">
                        ${booking.amount}
                      </div>
                      <Badge
                        variant={
                          booking.status === 'confirmed' ? 'success' :
                          booking.status === 'checked_in' ? 'info' :
                          booking.status === 'pending' ? 'warning' : 'default'
                        }
                        size="sm"
                      >
                        {booking.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Alerts & Notifications */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">System Alerts</h3>
              <div className="space-y-4">
                <div className="flex items-start p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-yellow-800">
                      High demand detected
                    </p>
                    <p className="text-sm text-yellow-700 mt-1">
                      Meeting rooms are 95% booked for next week. Consider dynamic pricing.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <Activity className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-blue-800">
                      New feature available
                    </p>
                    <p className="text-sm text-blue-700 mt-1">
                      QR code check-ins are now live for all spaces.
                    </p>
                  </div>
                </div>

                <div className="flex items-start p-4 bg-green-50 border border-green-200 rounded-lg">
                  <Star className="h-5 w-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-green-800">
                      Excellent reviews
                    </p>
                    <p className="text-sm text-green-700 mt-1">
                      Your average rating increased to 4.8 stars this month.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <div className="space-y-8">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Revenue Analytics</h3>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="p-6">
              <h4 className="text-base font-semibold text-gray-900 mb-4">Top Performing Spaces</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Executive Meeting Room</span>
                  <span className="text-sm font-medium">$2,340</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Private Office Suite</span>
                  <span className="text-sm font-medium">$1,890</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Coworking Space</span>
                  <span className="text-sm font-medium">$1,650</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h4 className="text-base font-semibold text-gray-900 mb-4">Peak Hours</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">9:00 AM - 11:00 AM</span>
                  <span className="text-sm font-medium">85% occupied</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">2:00 PM - 4:00 PM</span>
                  <span className="text-sm font-medium">78% occupied</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">10:00 AM - 12:00 PM</span>
                  <span className="text-sm font-medium">72% occupied</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h4 className="text-base font-semibold text-gray-900 mb-4">Customer Satisfaction</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Average Rating</span>
                  <span className="text-sm font-medium">4.8/5.0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Total Reviews</span>
                  <span className="text-sm font-medium">1,247</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Repeat Customers</span>
                  <span className="text-sm font-medium">67%</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Other tabs placeholder */}
      {(activeTab === 'bookings' || activeTab === 'spaces' || activeTab === 'users') && (
        <Card className="p-8">
          <div className="text-center">
            <div className="text-6xl text-gray-300 mb-4">🚧</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Management
            </h3>
            <p className="text-gray-600 mb-6">
              This section is under development. Full CRUD functionality will be available soon.
            </p>
            <Badge variant="warning">Coming Soon</Badge>
          </div>
        </Card>
      )}
    </div>
  );
};