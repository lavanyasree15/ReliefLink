import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TextField, MenuItem, Button, Alert } from '@mui/material';
import { Users, ArrowLeft } from 'lucide-react';
import PublicLayout from '../../layouts/PublicLayout';
import { SERVICE_AREAS } from '../../data/mockData';
import { useApp } from '../../context/AppContext';

export function VolunteerRegisterPage() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    serviceArea: 'North Basin',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const { registerVolunteer } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim()) {
      setError('Please complete all required fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Password and Confirm Password do not match.');
      return;
    }
    const res = registerVolunteer(form);
    if (!res.success) {
      setError(res.error);
      return;
    }
    navigate('/auth/volunteer/status');
  };

  return (
    <PublicLayout>
      <div className="max-w-[540px] mx-auto px-4 py-10">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#52635B] hover:text-[#245B45] no-underline mb-5"
        >
          <ArrowLeft size={15} />
          <span>Back to Role Selection</span>
        </Link>

        <div className="bg-white border border-[#DCE5DE] rounded-[10px] p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#DCE5DE]">
            <div className="w-10 h-10 rounded-lg bg-[#E8F1EB] text-[#245B45] flex items-center justify-center shrink-0">
              <Users size={20} />
            </div>
            <div>
              <h1 className="text-[20px] font-semibold text-[#24312B] m-0">
                Volunteer Registration
              </h1>
              <p className="text-[13px] text-[#52635B] m-0">
                Join field delivery operations in your designated community area
              </p>
            </div>
          </div>

          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <TextField
              fullWidth
              label="Full Name"
              value={form.fullName}
              onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
              required
            />
            <TextField
              fullWidth
              label="Email"
              type="email"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              required
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextField
                fullWidth
                label="Phone Number"
                value={form.phone}
                onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                required
              />
              <TextField
                select
                fullWidth
                label="Service Area"
                value={form.serviceArea}
                onChange={(e) => setForm((p) => ({ ...p, serviceArea: e.target.value }))}
                required
              >
                {SERVICE_AREAS.map((area) => (
                  <MenuItem key={area} value={area}>
                    {area}
                  </MenuItem>
                ))}
              </TextField>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextField
                fullWidth
                label="Password"
                type="password"
                value={form.password}
                onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                helperText="Minimum 8 characters"
                required
              />
              <TextField
                fullWidth
                label="Confirm Password"
                type="password"
                value={form.confirmPassword}
                onChange={(e) => setForm((p) => ({ ...p, confirmPassword: e.target.value }))}
                required
              />
            </div>

            <Button type="submit" variant="contained" fullWidth size="large">
              Complete Volunteer Registration
            </Button>
          </form>

          <div className="mt-5 pt-4 border-t border-[#DCE5DE] text-center text-[13px] text-[#52635B]">
            Already registered?{' '}
            <Link
              to="/auth/volunteer/login"
              className="text-[#245B45] font-medium no-underline hover:underline"
            >
              Sign in here
            </Link>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}

export default VolunteerRegisterPage;
