import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TextField, Button, Alert } from '@mui/material';
import { ShieldCheck, ArrowLeft, Lock } from 'lucide-react';
import PublicLayout from '../../layouts/PublicLayout';
import { useApp } from '../../context/AppContext';

export function CoordinatorLoginPage() {
  const [email, setEmail] = useState('coordinator@sahaayasetu.org');
  const [password, setPassword] = useState('Password@123');
  const [error, setError] = useState('');
  const { loginUser } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const res = loginUser('Coordinator', email, password);
    if (!res.success) {
      setError(res.error);
      return;
    }
    navigate('/coordinator/dashboard');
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
              <ShieldCheck size={20} />
            </div>
            <div>
              <h1 className="text-[20px] font-semibold text-[#24312B] m-0">
                Field Coordinator Login
              </h1>
              <p className="text-[13px] text-[#52635B] m-0 flex items-center gap-1">
                <Lock size={12} /> Authorized coordination personnel only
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
              label="Official Email"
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
              Sign In to Coordinator Workspace
            </Button>
          </form>

          <div className="mt-5 pt-4 border-t border-[#DCE5DE] text-[12.5px] text-[#52635B]">
            Demo Coordinator: <span className="font-medium text-[#24312B]">coordinator@sahaayasetu.org</span> /{' '}
            <span className="font-medium text-[#24312B]">Password@123</span>
          </div>

          <div className="mt-4 pt-4 border-t border-[#DCE5DE] text-center text-[13px] text-[#52635B]">
            Received an invitation token?{' '}
            <Link
              to="/auth/coordinator/activate"
              className="text-[#245B45] font-medium no-underline hover:underline"
            >
              Activate Coordinator Account
            </Link>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}

export default CoordinatorLoginPage;
