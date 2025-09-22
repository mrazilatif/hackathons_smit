import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Users, GraduationCap, Award, Calendar, Download, RefreshCw } from 'lucide-react';

interface AnalyticsData {
  totalStudents: number;
  activeUsers: number;
  completionRate: number;
  avgGPA: number;
  monthlyEnrollments: number[];
  gradeDistribution: { grade: string; count: number }[];
  coursePopularity: { course: string; students: number }[];
}

export const Analytics: React.FC = () => {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d');

  // Mock data - in production, this would fetch from your FastAPI /analytics endpoint
  useEffect(() => {
    const fetchAnalytics = async () => {
      setIsLoading(true);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mockData: AnalyticsData = {
        totalStudents: 1247,
        activeUsers: 89,
        completionRate: 94.2,
        avgGPA: 3.67,
        monthlyEnrollments: [45, 52, 38, 67, 78, 85, 92, 88, 105, 98, 112, 125],
        gradeDistribution: [
          { grade: 'A', count: 287 },
          { grade: 'B', count: 412 },
          { grade: 'C', count: 298 },
          { grade: 'D', count: 156 },
          { grade: 'F', count: 94 }
        ],
        coursePopularity: [
          { course: 'Computer Science', students: 324 },
          { course: 'Mathematics', students: 298 },
          { course: 'Engineering', students: 276 },
          { course: 'Physics', students: 189 },
          { course: 'Chemistry', students: 160 }
        ]
      };
      
      setData(mockData);
      setIsLoading(false);
    };

    fetchAnalytics();
  }, [timeRange]);

  const BarChart = ({ data, label }: { data: number[]; label: string }) => {
    const max = Math.max(...data);
    
    return (
      <div className="space-y-2">
        <div className="flex items-end space-x-1 h-32">
          {data.map((value, index) => (
            <div key={index} className="flex-1 flex flex-col justify-end">
              <div
                className="bg-blue-500 rounded-t"
                style={{ height: `${(value / max) * 100}%` }}
              ></div>
              <div className="text-xs text-gray-500 text-center mt-1">
                {index + 1}
              </div>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-600 text-center">{label}</p>
      </div>
    );
  };

  const DonutChart = ({ data }: { data: { grade: string; count: number }[] }) => {
    const total = data.reduce((sum, item) => sum + item.count, 0);
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
    
    return (
      <div className="flex items-center space-x-6">
        <div className="relative w-32 h-32">
          <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 32 32">
            <circle
              cx="16"
              cy="16"
              r="14"
              fill="none"
              stroke="#f3f4f6"
              strokeWidth="4"
            />
            {data.map((item, index) => {
              const percentage = (item.count / total) * 100;
              const strokeDasharray = `${percentage * 0.88} ${100 - percentage * 0.88}`;
              const strokeDashoffset = data.slice(0, index).reduce((acc, prev) => acc - (prev.count / total) * 88, 88);
              
              return (
                <circle
                  key={item.grade}
                  cx="16"
                  cy="16"
                  r="14"
                  fill="none"
                  stroke={colors[index]}
                  strokeWidth="4"
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                />
              );
            })}
          </svg>
        </div>
        
        <div className="space-y-2">
          {data.map((item, index) => (
            <div key={item.grade} className="flex items-center space-x-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: colors[index] }}
              ></div>
              <span className="text-sm font-medium">{item.grade}: {item.count}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded-xl"></div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-64 bg-gray-200 rounded-xl"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const metrics = [
    {
      title: 'Total Students',
      value: data.totalStudents.toLocaleString(),
      change: '+12%',
      trend: 'up',
      icon: GraduationCap,
      color: 'blue'
    },
    {
      title: 'Active Users',
      value: data.activeUsers.toString(),
      change: '+5%',
      trend: 'up',
      icon: Users,
      color: 'green'
    },
    {
      title: 'Completion Rate',
      value: `${data.completionRate}%`,
      change: '+2.1%',
      trend: 'up',
      icon: Award,
      color: 'purple'
    },
    {
      title: 'Average GPA',
      value: data.avgGPA.toFixed(2),
      change: '+0.03',
      trend: 'up',
      icon: TrendingUp,
      color: 'orange'
    }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h2>
          <p className="text-gray-600 mt-1">View insights and performance metrics</p>
        </div>
        
        <div className="flex items-center space-x-3">
          {/* Time Range Selector */}
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as any)}
            className="border border-gray-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          
          <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </button>
          
          <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Download className="w-4 h-4 mr-2" />
            Export
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          const TrendIcon = metric.trend === 'up' ? TrendingUp : TrendingDown;
          
          return (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl bg-${metric.color}-100`}>
                  <Icon className={`w-6 h-6 text-${metric.color}-600`} />
                </div>
                <div className={`flex items-center text-sm ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  <TrendIcon className="w-4 h-4 mr-1" />
                  {metric.change}
                </div>
              </div>
              
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{metric.title}</p>
                <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Enrollments */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Monthly Enrollments</h3>
            <Calendar className="w-5 h-5 text-gray-500" />
          </div>
          <BarChart data={data.monthlyEnrollments} label="Monthly enrollment trends" />
        </div>

        {/* Grade Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Grade Distribution</h3>
            <Award className="w-5 h-5 text-gray-500" />
          </div>
          <DonutChart data={data.gradeDistribution} />
        </div>

        {/* Course Popularity */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Popular Courses</h3>
            <GraduationCap className="w-5 h-5 text-gray-500" />
          </div>
          <div className="space-y-4">
            {data.coursePopularity.map((course, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900">{course.course}</span>
                <div className="flex items-center space-x-3">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${(course.students / Math.max(...data.coursePopularity.map(c => c.students))) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600">{course.students}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Summary */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Performance Summary</h3>
            <TrendingUp className="w-5 h-5 text-gray-500" />
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <div>
                <p className="font-medium text-green-900">High Performers</p>
                <p className="text-sm text-green-600">GPA 3.7+</p>
              </div>
              <div className="text-2xl font-bold text-green-600">
                {Math.round(data.totalStudents * 0.35)}
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
              <div>
                <p className="font-medium text-yellow-900">Average Performers</p>
                <p className="text-sm text-yellow-600">GPA 3.0-3.7</p>
              </div>
              <div className="text-2xl font-bold text-yellow-600">
                {Math.round(data.totalStudents * 0.50)}
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
              <div>
                <p className="font-medium text-red-900">At Risk</p>
                <p className="text-sm text-red-600">GPA below 3.0</p>
              </div>
              <div className="text-2xl font-bold text-red-600">
                {Math.round(data.totalStudents * 0.15)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};