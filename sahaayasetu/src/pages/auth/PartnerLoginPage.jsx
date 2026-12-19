import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TextField, Button, Alert } from '@mui/material';
import { Building2, ArrowLeft } from 'lucide-react';
import PublicLayout from '../../layouts/PublicLayout';
import { useApp } from '../../context/AppContext';

export function PartnerLoginPage() {
  const [email, setEmail] = useState('meera@jalsevacollective.org');
  const [password, setPassword] = useState('Password@123');
  const [error, setError] = useState('');
  const { loginUser } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter your official email and password.');
      return;
    }
    const res = loginUser('Partner', email, password);
    if (!res.success) {
      setError(res.error);
      return;
    }
    if (res.user.verificationStatus === 'Verified') {
      navigate('/partner/dashboard');
    } else {
      navigate('/auth/partner/verification-status');
    }
  };

  const quickAccounts = [
    { label: 'JalSeva Collective (Verified)', email: 'meera@jalsevacollective.org' },
    { label: 'Seva Relief Foundation (Verified)', email: 'rajesh@sevarelief.org' },
    { label: 'Karuna Shelter (Under Review)', email: 'priya@karunashelter.org' },
    { label: 'Umeed Food Bank (Pending)', email: 'farhan@umeedfoodbank.org' },
    { label: 'Navjeevan Care (Rejected)', email: 'suresh@navjeevancare.org' },
  ];

  return (
    <PublicLayout>
      <div className="max-w-[480px] mx-auto px-4 py-12">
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
              <Building2 size={20} />
            </div>
            <div>
              <h1 className="text-[20px] font-semibold text-[#24312B] m-0">
                Partner Organization Login
              </h1>
              <p className="text-[13px] text-[#52635B] m-0">
                Sign in to manage resource offers and track verification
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
              Sign In as Partner Organization
            </Button>
          </form>

          <div className="mt-5 pt-4 border-t border-[#DCE5DE]">
            <div className="text-[12px] font-medium text-[#52635B] mb-2">
              Demo Partner Accounts (Password: Password@123)
            </div>
            <div className="flex flex-wrap gap-1.5">
              {quickAccounts.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => {
                    setEmail(acc.email);
                    setPassword('Password@123');
                    setError('');
                  }}
                  className="text-left px-2.5 py-1 rounded border border-[#DCE5DE] bg-[#F7F9F7] hover:bg-[#E8F1EB] text-[12px] text-[#24312B] cursor-pointer transition-colors"
                >
                  {acc.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#DCE5DE] text-center text-[13px] text-[#52635B]">
            New aid organization?{' '}
            <Link to="/auth/partner/register" className="text-[#245B45] font-medium no-underline hover:underline">
              Register your organization
            </Link>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}

export default PartnerLoginPage;
