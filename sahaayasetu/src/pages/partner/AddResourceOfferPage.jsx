import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TextField, MenuItem, Button, Alert } from '@mui/material';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import PartnerShell from './PartnerShell';
import PageHeader from '../../components/common/PageHeader';
import { RESOURCE_CATEGORIES, SERVICE_AREAS } from '../../data/mockData';
import { useApp } from '../../context/AppContext';

export function AddResourceOfferPage() {
  const { currentUser, createResourceOffer } = useApp();
  const navigate = useNavigate();
  const isVerified = currentUser?.verificationStatus === 'Verified';

  const [form, setForm] = useState({
    category: 'Drinking Water',
    resourceName: '',
    totalQuantity: '',
    unit: 'packets',
    serviceArea: currentUser?.serviceArea || 'North Basin',
    expiryDate: '2027-01-20',
    description: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const qty = Number(form.totalQuantity);
    if (!form.resourceName.trim() || !form.unit.trim() || !form.expiryDate) {
      setError('Please complete all required resource fields.');
      return;
    }
    if (!qty || qty <= 0) {
      setError('Quantity must be greater than zero.');
      return;
    }
    const res = createResourceOffer(form);
    if (!res.success) {
      setError(res.error);
      return;
    }
    navigate('/partner/offers');
  };

  return (
    <PartnerShell>
      <PageHeader
        title="Add Resource Offer"
        subtitle="Publish verified available supplies for Field Coordinator allocation."
        actions={
          <Button
            component={Link}
            to="/partner/offers"
            variant="outlined"
            startIcon={<ArrowLeft size={15} />}
          >
            Back to My Offers
          </Button>
        }
      />

      {!isVerified ? (
        <div className="bg-white border border-[#DCE5DE] rounded-[10px] p-6 max-w-2xl">
          <div className="flex items-start gap-3">
            <ShieldAlert size={22} className="text-[#D99A27] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-[17px] font-semibold text-[#24312B] m-0">
                Organization Verification Required
              </h2>
              <p className="mt-1.5 text-[14px] text-[#52635B] leading-relaxed">
                Your current status is <strong>{currentUser?.verificationStatus}</strong>. Only
                verified partner organizations are permitted to publish resource offers into the
                SahaayaSetu coordination pool.
              </p>
              <div className="mt-4">
                <Button component={Link} to="/auth/partner/verification-status" variant="contained">
                  View Verification Status
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-[#DCE5DE] rounded-[10px] p-6 sm:p-8 max-w-3xl">
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextField
                select
                fullWidth
                label="Resource Category"
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                required
              >
                {RESOURCE_CATEGORIES.map((c) => (
                  <MenuItem key={c} value={c}>
                    {c}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                fullWidth
                label="Resource Name"
                placeholder="e.g., Sealed Drinking Water Packets"
                value={form.resourceName}
                onChange={(e) => setForm((p) => ({ ...p, resourceName: e.target.value }))}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <TextField
                fullWidth
                label="Quantity"
                type="number"
                inputProps={{ min: 1 }}
                value={form.totalQuantity}
                onChange={(e) => setForm((p) => ({ ...p, totalQuantity: e.target.value }))}
                required
              />
              <TextField
                fullWidth
                label="Unit"
                placeholder="packets, kits, units"
                value={form.unit}
                onChange={(e) => setForm((p) => ({ ...p, unit: e.target.value }))}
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

            <TextField
              fullWidth
              label="Availability Period (Valid / Expiry Date)"
              type="date"
              InputLabelProps={{ shrink: true }}
              value={form.expiryDate}
              onChange={(e) => setForm((p) => ({ ...p, expiryDate: e.target.value }))}
              required
            />

            <TextField
              fullWidth
              multiline
              rows={3}
              label="Description & Pickup Notes"
              placeholder="Specify packaging details, storage condition, or pickup window..."
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            />

            <div className="pt-2 flex items-center justify-end gap-3">
              <Button component={Link} to="/partner/offers" variant="outlined">
                Cancel
              </Button>
              <Button type="submit" variant="contained">
                Publish Resource Offer
              </Button>
            </div>
          </form>
        </div>
      )}
    </PartnerShell>
  );
}

export default AddResourceOfferPage;
