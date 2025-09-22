import React from 'react';
import { Users, GraduationCap, BarChart3, TrendingUp, Calendar, Award, Clock, ArrowUpRight } from 'lucide-react';

interface DashboardProps {
  onNavigate: (view: 'dashboard' | 'students' | 'users' | 'analytics') => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const stats = [
    {
      id: 1,
      name: 'Total Students',
      value: '1,247',
      change: '+12%',
      changeType: 'increase',
      icon: GraduationCap,
      color: 'bg-blue-500',
      trend: [20, 25, 30, 28, 35, 40, 38, 45]
    },
    {
      id: 2,
      name: 'Active Users',
      value: '89',
      change: '+5%',
      changeType: 'increase',
      icon: Users,
      color: 'bg-green-500',
      trend: [15, 18, 20, 22, 19, 25, 28, 30]
    },
    {
      id: 3,
      name: 'Course Completion',
      value: '94.2%',
      change: '+2.1%',
      changeType: 'increase',
      icon: Award,
      color: 'bg-purple-500',
      trend: [80, 82, 85, 88, 90, 92, 94, 94.2]
    },
    {
      id: 4,
      name: 'Average GPA',
      value: '3.67',
      change: '+0.03',
      changeType: 'increase',
      icon: BarChart3,
      color: 'bg-orange-500',
      trend: [3.4, 3.5, 3.55, 3.6, 3.62, 3.65, 3.66, 3.67]
    }
  ];

  const recentActivity = [
    {
      id: 1,
      type: 'student',
      message: 'New student John Smith enrolled in Computer Science',
      time: '2 hours ago',
      icon: GraduationCap
    },
    {
      id: 2,
      type: 'user',
      message: 'User Sarah Johnson updated her profile',
      time: '4 hours ago',
      icon: Users
    },
    {
      id: 3,
      type: 'analytics',
      message: 'Monthly report generated successfully',
      time: '6 hours ago',
      icon: BarChart3
    },
    {
      id: 4,
      type: 'system',
      message: 'Database backup completed',
      time: '8 hours ago',
      icon: Clock
    }
  ];

  const quickActions = [
    {
      title: 'Add New Student',
      description: 'Register a new student in the system',
      action: () => onNavigate('students'),
      icon: GraduationCap,
      color: 'bg-blue-500'
    },
    {
      title: 'Manage Users',
      description: 'View and manage system users',
      action: () => onNavigate('users'),
      icon: Users,
      color: 'bg-green-500'
    },
    {
      title: 'View Analytics',
      description: 'Check performance metrics and reports',
      action: () => onNavigate('analytics'),
      icon: BarChart3,
      color: 'bg-purple-500'
    }
  ];

  const MiniChart = ({ data }: { data: number[] }) => {
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min;

    return (
      <svg className="w-16 h-8" viewBox="0 0 64 32">
        <polyline
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          points={data.map((point, index) => {
            const x = (index / (data.length - 1)) * 64;
            const y = 32 - ((point - min) / range) * 32;
            return `${x},${y}`;
          }).join(' ')}
        />
      </svg>
    );
  };

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">Welcome Back!</h2>
        <p className="text-blue-100 mb-4">Here's what's happening with your management system today.</p>
        <div className="flex items-center text-blue-100">
          <Calendar className="w-4 h-4 mr-2" />
          <span className="text-sm">{new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${stat.color} bg-opacity-10`}>
                  <Icon className={`w-6 h-6 text-${stat.color.split('-')[1]}-500`} />
                </div>
                <div className="text-green-500">
                  <MiniChart data={stat.trend} />
                </div>
              </div>
              
              <div className="space-y-1">
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <div className="flex items-end space-x-2">
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <div className="flex items-center text-sm text-green-600">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    {stat.change}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <button
                  key={index}
                  onClick={action.action}
                  className="w-full flex items-center p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all group"
                >
                  <div className={`p-2 rounded-lg ${action.color} bg-opacity-10 mr-4`}>
                    <Icon className={`w-5 h-5 text-${action.color.split('-')[1]}-500`} />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-medium text-gray-900 group-hover:text-blue-900">
                      {action.title}
                    </p>
                    <p className="text-sm text-gray-600">{action.description}</p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-blue-500" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.map((activity) => {
              const Icon = activity.icon;
              return (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className="p-2 rounded-lg bg-gray-100">
                    <Icon className="w-4 h-4 text-gray-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{activity.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};