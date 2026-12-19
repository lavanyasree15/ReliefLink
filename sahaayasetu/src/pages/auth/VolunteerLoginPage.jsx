import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TextField, Button, Alert } from '@mui/material';
import { Users, ArrowLeft } from 'lucide-react';
import PublicLayout from '../../layouts/PublicLayout';
import { useApp } from '../../context/AppContext';

export function VolunteerLoginPage() {
  const [email, setEmail] = useState('arjun.verma@volunteer.org');
  const [password, setPassword] = useState('Password@123');
  const [error, setError] = useState('');
  const { loginUser } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const res = loginUser('Volunteer', email, password);
    if (!res.success) {
      setError(res.error);
      return;
    }
    navigate('/volunteer/dashboard');
  };

  return (
    <PublicLayout>
      <div className="max-w-[460px] mx-auto px-4 py-12">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#52635B] hover:text-[#245B45] no-underline mb-5"
        >
          <ArrowLeft size={15} />
          <span>Back to Role Selection</span>
        </Link>

        <div className="bg-white border border-[#DCE5DE] rounded-[10px] p-6 sm:p-7">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-lg bg-[#E8F1EB] text-[#245B45] flex items-center justify-center shrink-0">
              <Users size={20} />
            </div>
            <div>
              <h1 className="text-[20px] font-semibold text-[#24312B] m-0">
                Volunteer Login
              </h1>
              <p className="text-[13px] text-[#52635B] m-0">
                Sign in to view assigned pickup and delivery dispatches
              </p>
            </div>
          </div>

          {error && (
            <Alert severity="error" sx={{ mb: 2.5 }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <TextField
              fullWidth
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <TextField
              fullWidth
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <Button type="submit" variant="contained" fullWidth size="large">
              Sign In as Volunteer
            </Button>
          </form>

          <div className="mt-5 pt-4 border-t border-[#DCE5DE] space-y-1.5 text-[12px] text-[#52635B]">
            <div className="font-medium">Demo Volunteers (Password: Password@123)</div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: 'Arjun Verma (North Basin)', email: 'arjun.verma@volunteer.org' },
                { label: 'Kavya Nair (Central Hub)', email: 'kavya.nair@volunteer.org' },
              ].map((v) => (
                <button
                  key={v.email}
                  type="button"
                  onClick={() => {
                    setEmail(v.email);
                    setPassword('Password@123');
                  }}
                  className="px-2.5 py-1 rounded border border-[#DCE5DE] bg-[#F7F9F7] hover:bg-[#E8F1EB] text-[#24312B] cursor-pointer"
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-[#DCE5DE] text-center text-[13px] text-[#52635B]">
            New volunteer?{' '}
            <Link
              to="/auth/volunteer/register"
              className="text-[#245B45] font-medium no-underline hover:underline"
            >
              Register here
            </Link>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}

export default VolunteerLoginPage;
