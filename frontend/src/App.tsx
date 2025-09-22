import React, { useState, useEffect } from 'react';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';
import { Students } from './components/Students';
import { Users } from './components/Users';
import { Analytics } from './components/Analytics';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';

export type User = {
  id: number;
  email: string;
  name: string;
  role: string;
  created_at: string;
  is_active: boolean;
};

export type Student = {
  id: number;
  name: string;
  email: string;
  student_id: string;
  course: string;
  year: number;
  gpa: number;
  status: string;
  enrollment_date: string;
};

export type AuthContextType = {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
};

function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'students' | 'users' | 'analytics'>('dashboard');
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on app load
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedAuth = localStorage.getItem('isAuthenticated');
    
    if (savedUser && savedAuth === 'true') {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
    
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // Mock login - in production, this would call your FastAPI /users/login endpoint
      setIsLoading(true);
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock successful login
      const mockUser: User = {
        id: 1,
        email: email,
        name: 'John Doe',
        role: 'admin',
        created_at: new Date().toISOString(),
        is_active: true
      };
      
      setUser(mockUser);
      setIsAuthenticated(true);
      localStorage.setItem('user', JSON.stringify(mockUser));
      localStorage.setItem('isAuthenticated', 'true');
      
      return true;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('user');
    localStorage.removeItem('isAuthenticated');
    setCurrentView('dashboard');
  };

  const authContext: AuthContextType = {
    user,
    login,
    logout,
    isAuthenticated
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Login onLogin={login} isLoading={isLoading} />;
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'students':
        return <Students />;
      case 'users':
        return <Users />;
      case 'analytics':
        return <Analytics />;
      default:
        return <Dashboard onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar 
        currentView={currentView} 
        onNavigate={setCurrentView} 
        user={user}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          user={user} 
          onLogout={logout} 
          currentView={currentView} 
        />
        
        <main className="flex-1 overflow-y-auto">
          {renderCurrentView()}
        </main>
      </div>
    </div>
  );
}

export default App;