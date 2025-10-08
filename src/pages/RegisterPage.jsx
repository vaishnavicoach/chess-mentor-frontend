import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { LogIn, UserPlus, Home } from 'lucide-react';

// ✅ FIX: Use your environment variable instead of hardcoding localhost
const API =
  import.meta.env.VITE_API_URL
    ? `${import.meta.env.VITE_API_URL}/api`
    : 'http://127.0.0.1:8000/api';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [isRegistering, setIsRegistering] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsRegistering(true);

    try {
      // ✅ Automatically uses correct backend (local or Render)
      await axios.post(`${API}/coaches/register`, formData);
      alert('✅ Coach account created successfully! You can now log in.');
      navigate('/coach-login');
    } catch (error) {
      console.error('Registration error:', error);
      alert(error.response?.data?.detail || '❌ Registration failed. Please try again.');
    }

    setIsRegistering(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-0 shadow-xl backdrop-blur-sm bg-white/90">
        {/* Header */}
        <CardHeader className="text-center bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-t-lg">
          <div className="flex items-center justify-center gap-3 mb-2">
            <UserPlus className="w-8 h-8" />
          </div>
          <CardTitle className="text-2xl">Coach Registration</CardTitle>
          <p className="text-emerald-100 text-sm">Create your coaching account</p>
        </CardHeader>

        {/* Form */}
        <CardContent className="p-8">
          <form onSubmit={handleRegister} className="space-y-6">
            <div>
              <Label htmlFor="username" className="text-sm font-semibold text-gray-700">
                Username
              </Label>
              <Input
                id="username"
                type="text"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                placeholder="Enter username"
                required
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="password" className="text-sm font-semibold text-gray-700">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="Enter password"
                required
                className="mt-2"
              />
            </div>

            <Button
              type="submit"
              disabled={isRegistering}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 text-lg"
            >
              {isRegistering ? 'Creating Account...' : 'Register'}
            </Button>
          </form>

          {/* Footer Buttons */}
          <div className="mt-8 pt-6 border-t flex flex-col gap-3">
            <Button
              onClick={() => navigate('/coach-login')}
              variant="outline"
              className="w-full border-emerald-600 text-emerald-600 hover:bg-emerald-50"
            >
              <LogIn className="w-4 h-4 mr-2" />
              Back to Login
            </Button>

            <Button
              onClick={() => navigate('/')}
              variant="outline"
              className="w-full border-gray-300 text-gray-600 hover:bg-gray-50"
            >
              <Home className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RegisterPage;
