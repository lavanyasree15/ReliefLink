import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Alert,
} from '@mui/material';
import { KeyRound } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function OtpAcknowledgementDialog({ dispatch, open, onClose }) {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const { updateDispatchProgress } = useApp();

  if (!dispatch) return null;

  const handleConfirm = (e) => {
    e.preventDefault();
    setError('');
    const res = updateDispatchProgress(dispatch.id, 'ACKNOWLEDGE', otp);
    if (!res.success) {
      setError(res.error);
      return;
    }
    setOtp('');
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ fontSize: '1.05rem', fontWeight: 600, pb: 1 }}>
        Delivery Acknowledgement — {dispatch.id}
      </DialogTitle>
      <form onSubmit={handleConfirm}>
        <DialogContent dividers sx={{ borderColor: '#DCE5DE' }}>
          <div className="space-y-3">
            <div className="p-3 rounded-lg bg-[#F7F9F7] border border-[#DCE5DE] text-[13px] space-y-1">
              <div className="font-medium text-[#24312B]">{dispatch.communityArea}</div>
              <div className="text-[#52635B] tabular-nums">
                {dispatch.quantity} {dispatch.unit} · {dispatch.category}
              </div>
            </div>

            <p className="text-[13px] text-[#52635B] m-0 leading-relaxed">
              Enter the 6-digit one-time acknowledgement code provided by the designated community
              representative upon handover.
            </p>

            <div className="flex items-center justify-between text-[12px] bg-[#E8F1EB] text-[#245B45] px-3 py-2 rounded-md">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <KeyRound size={14} /> Mock Recipient Code:
              </span>
              <button
                type="button"
                onClick={() => {
                  setOtp(dispatch.otpCode);
                  setError('');
                }}
                className="font-semibold tabular-nums underline bg-transparent border-0 text-[#245B45] cursor-pointer"
              >
                {dispatch.otpCode} (Click to fill)
              </button>
            </div>

            {error && <Alert severity="error">{error}</Alert>}

            <TextField
              fullWidth
              label="6-Digit One-Time Code"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              inputProps={{ maxLength: 6, className: 'tabular-nums' }}
              required
            />
          </div>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
          <Button
            type="button"
            variant="outlined"
            onClick={() => {
              setOtp('');
              setError('');
              onClose();
            }}
          >
            Cancel
          </Button>
          <Button type="submit" variant="contained">
            Confirm Acknowledgement
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

export default OtpAcknowledgementDialog;
