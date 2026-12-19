import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TextField, MenuItem, Button, Alert } from '@mui/material';
import { Building2, ArrowLeft } from 'lucide-react';
import PublicLayout from '../../layouts/PublicLayout';
import FileUploadBox from '../../components/common/FileUploadBox';
import { SERVICE_AREAS } from '../../data/mockData';
import { useApp } from '../../context/AppContext';

const ORG_TYPES = [
  'Registered Humanitarian NGO',
  'Water & Sanitation NGO',
  'Medical & Health Relief NGO',
  'Community Charitable Trust',
  'Food & Nutrition Collective',
  'Civil Society Organization',
];

export function PartnerRegisterPage() {
  const [form, setForm] = useState({
    organizationName: '',
    organizationType: 'Registered Humanitarian NGO',
    contactPerson: '',
    email: '',
    phone: '',
    serviceArea: 'North Basin',
    password: '',
    confirmPassword: '',
  });
  const [documentFile, setDocumentFile] = useState(null);
  const [docError, setDocError] = useState('');
  const [error, setError] = useState('');
  const { registerPartner } = useApp();
  const navigate = useNavigate();

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setDocError('');

    if (!form.organizationName.trim() || !form.contactPerson.trim() || !form.email.trim() || !form.phone.trim()) {
      setError('All organization and contact fields are required.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid official email address.');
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
    if (!documentFile) {
      setDocError('Please upload your organization registration document for coordinator review.');
      return;
    }

    const res = registerPartner({ ...form, document: documentFile });
    if (!res.success) {
      setError(res.error);
      return;
    }
    navigate('/auth/partner/verification-status');
  };

  return (
    <PublicLayout>
      <div className="max-w-[660px] mx-auto px-4 py-10">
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
              <Building2 size={20} />
            </div>
            <div>
              <h1 className="text-[20px] font-semibold text-[#24312B] m-0">
                Partner Organization Registration
              </h1>
              <p className="text-[13px] text-[#52635B] m-0">
                Submitted organizations require Field Coordinator verification before publishing offers
              </p>
            </div>
          </div>

          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextField
                fullWidth
                label="Organization Name"
                value={form.organizationName}
                onChange={handleChange('organizationName')}
                required
              />
              <TextField
                select
                fullWidth
                label="Organization Type"
                value={form.organizationType}
                onChange={handleChange('organizationType')}
                required
              >
                {ORG_TYPES.map((t) => (
                  <MenuItem key={t} value={t}>
                    {t}
                  </MenuItem>
                ))}
              </TextField>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextField
                fullWidth
                label="Contact Person"
                value={form.contactPerson}
                onChange={handleChange('contactPerson')}
                required
              />
              <TextField
                fullWidth
                label="Official Email"
                type="email"
                value={form.email}
                onChange={handleChange('email')}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextField
                fullWidth
                label="Phone Number"
                placeholder="+91 98000 00000"
                value={form.phone}
                onChange={handleChange('phone')}
                required
              />
              <TextField
                select
                fullWidth
                label="Primary Service Area"
                value={form.serviceArea}
                onChange={handleChange('serviceArea')}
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
                onChange={handleChange('password')}
                helperText="Minimum 8 characters"
                required
              />
              <TextField
                fullWidth
                label="Confirm Password"
                type="password"
                value={form.confirmPassword}
                onChange={handleChange('confirmPassword')}
                required
              />
            </div>

            <div className="pt-1">
              <FileUploadBox
                label="Organization Registration Document Upload"
                file={documentFile}
                onFileSelect={(f) => {
                  setDocumentFile(f);
                  if (docError) setDocError('');
                }}
                error={docError}
              />
            </div>

            <div className="pt-2">
              <Button type="submit" variant="contained" fullWidth size="large">
                Submit Registration for Verification
              </Button>
            </div>
          </form>

          <div className="mt-5 pt-4 border-t border-[#DCE5DE] text-center text-[13px] text-[#52635B]">
            Already registered?{' '}
            <Link to="/auth/partner/login" className="text-[#245B45] font-medium no-underline hover:underline">
              Sign in here
            </Link>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}

export default PartnerRegisterPage;
