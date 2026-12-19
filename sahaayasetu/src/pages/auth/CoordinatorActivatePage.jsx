import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TextField, MenuItem, Button, Alert } from '@mui/material';
import { ShieldCheck, ArrowLeft, CheckCircle2, KeyRound } from 'lucide-react';
import PublicLayout from '../../layouts/PublicLayout';
import { SERVICE_AREAS } from '../../data/mockData';
import { useApp } from '../../context/AppContext';

export function CoordinatorActivatePage() {
  const { invitations, activateCoordinator } = useApp();
  const navigate = useNavigate();

  const [token, setToken] = useState('');
  const [validatedInvite, setValidatedInvite] = useState(null);
  const [tokenError, setTokenError] = useState('');

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    affiliation: '',
    serviceArea: 'North Basin',
    password: '',
    confirmPassword: '',
  });
  const [formError, setFormError] = useState('');
  const [activatedCoordinator, setActivatedCoordinator] = useState(null);

  const handleValidateToken = () => {
    setTokenError('');
    const clean = token.trim().toUpperCase();
    const match = invitations.find((i) => i.token.toUpperCase() === clean && !i.used);
    if (!match) {
      setValidatedInvite(null);
      setTokenError('Invitation token not recognized or already activated.');
      return;
    }
    setValidatedInvite(match);
    setForm((prev) => ({
      ...prev,
      email: match.email,
      affiliation: match.affiliation,
      serviceArea: match.serviceArea,
    }));
  };

  const handleActivateSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    if (!validatedInvite) {
      setFormError('Please validate your invitation token first.');
      return;
    }
    if (!form.fullName.trim() || !form.phone.trim() || !form.affiliation.trim()) {
      setFormError('All profile details are required.');
      return;
    }
    if (form.password.length < 8) {
      setFormError('Password must be at least 8 characters.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setFormError('Passwords do not match.');
      return;
    }

    const res = activateCoordinator(token, form);
    if (!res.success) {
      setFormError(res.error);
      return;
    }
    setActivatedCoordinator(res.coordinator);
  };

  return (
    <PublicLayout>
      <div className="max-w-[620px] mx-auto px-4 py-10">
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
              <ShieldCheck size={20} />
            </div>
            <div>
              <h1 className="text-[20px] font-semibold text-[#24312B] m-0">
                Coordinator Account Activation
              </h1>
              <p className="text-[13px] text-[#52635B] m-0">
                Public registration is disabled. Activate using an official invitation token.
              </p>
            </div>
          </div>

          {activatedCoordinator ? (
            <div className="space-y-5">
              <Alert severity="success" icon={<CheckCircle2 size={20} />}>
                Coordinator account activated successfully.
              </Alert>
              <div className="p-5 rounded-lg border border-[#B9DEC8] bg-[#EBF5EF]/60 space-y-2">
                <div className="text-[12px] font-medium text-[#258453]">
                  GENERATED COORDINATOR ID
                </div>
                <div className="text-[24px] font-bold text-[#24312B] tabular-nums">
                  {activatedCoordinator.id}
                </div>
                <div className="text-[13.5px] text-[#52635B]">
                  {activatedCoordinator.fullName} · {activatedCoordinator.affiliation} ·{' '}
                  {activatedCoordinator.serviceArea}
                </div>
              </div>
              <Button
                variant="contained"
                fullWidth
                size="large"
                onClick={() => navigate('/coordinator/dashboard')}
              >
                Proceed to Field Coordinator Dashboard
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Step 1: Invitation Validation */}
              <div className="p-4 rounded-lg border border-[#DCE5DE] bg-[#F7F9F7]">
                <div className="flex items-center gap-2 text-[13.5px] font-semibold text-[#24312B] mb-2">
                  <KeyRound size={15} className="text-[#245B45]" />
                  <span>Step 1: Invitation Validation</span>
                </div>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <TextField
                    fullWidth
                    label="Invitation Token"
                    placeholder="Enter invitation token (e.g. INV-SAH-2026)"
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                  />
                  <Button
                    type="button"
                    variant="contained"
                    onClick={handleValidateToken}
                    sx={{ minWidth: 150 }}
                  >
                    Validate Token
                  </Button>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-[12px] text-[#52635B]">
                  <span>Sample active tokens:</span>
                  {invitations
                    .filter((i) => !i.used)
                    .map((inv) => (
                      <button
                        key={inv.token}
                        type="button"
                        onClick={() => setToken(inv.token)}
                        className="px-2 py-0.5 rounded border border-[#DCE5DE] bg-white hover:bg-[#E8F1EB] text-[#245B45] font-medium tabular-nums cursor-pointer"
                      >
                        {inv.token}
                      </button>
                    ))}
                </div>
                {tokenError && (
                  <Alert severity="error" sx={{ mt: 2 }}>
                    {tokenError}
                  </Alert>
                )}
                {validatedInvite && (
                  <Alert severity="success" sx={{ mt: 2 }}>
                    Valid invitation verified for {validatedInvite.email} ({validatedInvite.affiliation}).
                  </Alert>
                )}
              </div>

              {/* Step 2: Coordinator Details */}
              <form onSubmit={handleActivateSubmit} className="space-y-4">
                {formError && <Alert severity="error">{formError}</Alert>}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <TextField
                    fullWidth
                    label="Full Name"
                    value={form.fullName}
                    onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                    disabled={!validatedInvite}
                    required
                  />
                  <TextField
                    fullWidth
                    label="Official Email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    disabled={!validatedInvite}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <TextField
                    fullWidth
                    label="Phone Number"
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    disabled={!validatedInvite}
                    required
                  />
                  <TextField
                    fullWidth
                    label="Organization Affiliation"
                    value={form.affiliation}
                    onChange={(e) => setForm((p) => ({ ...p, affiliation: e.target.value }))}
                    disabled={!validatedInvite}
                    required
                  />
                </div>

                <TextField
                  select
                  fullWidth
                  label="Assigned Service Area"
                  value={form.serviceArea}
                  onChange={(e) => setForm((p) => ({ ...p, serviceArea: e.target.value }))}
                  disabled={!validatedInvite}
                  required
                >
                  {SERVICE_AREAS.map((area) => (
                    <MenuItem key={area} value={area}>
                      {area}
                    </MenuItem>
                  ))}
                </TextField>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <TextField
                    fullWidth
                    label="Password"
                    type="password"
                    value={form.password}
                    onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                    disabled={!validatedInvite}
                    required
                  />
                  <TextField
                    fullWidth
                    label="Confirm Password"
                    type="password"
                    value={form.confirmPassword}
                    onChange={(e) => setForm((p) => ({ ...p, confirmPassword: e.target.value }))}
                    disabled={!validatedInvite}
                    required
                  />
                </div>

                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  size="large"
                  disabled={!validatedInvite}
                >
                  Activate Coordinator Account
                </Button>
              </form>
            </div>
          )}
        </div>
      </div>
    </PublicLayout>
  );
}

export default CoordinatorActivatePage;
