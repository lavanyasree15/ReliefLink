import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from '@mui/material';

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  confirmColor = 'primary',
  requireNote = false,
  noteLabel = 'Coordinator Note',
  notePlaceholder = 'Add review remarks...',
  onConfirm,
  onClose,
}) {
  const [note, setNote] = useState('');
  const [noteError, setNoteError] = useState('');

  useEffect(() => {
    if (open) {
      setNote('');
      setNoteError('');
    }
  }, [open]);

  const handleConfirm = () => {
    if (requireNote && !note.trim()) {
      setNoteError('Please enter a brief explanation before continuing.');
      return;
    }
    onConfirm(note.trim());
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ fontSize: '1.05rem', fontWeight: 600, pb: 1 }}>
        {title}
      </DialogTitle>
      <DialogContent sx={{ pt: 1 }}>
        <p className="text-[14px] text-[#52635B] leading-relaxed m-0">{description}</p>
        {requireNote && (
          <div className="mt-4">
            <TextField
              fullWidth
              multiline
              rows={3}
              label={noteLabel}
              placeholder={notePlaceholder}
              value={note}
              onChange={(e) => {
                setNote(e.target.value);
                if (noteError) setNoteError('');
              }}
              error={Boolean(noteError)}
              helperText={noteError}
            />
          </div>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5, pt: 1.5, gap: 1 }}>
        <Button onClick={onClose} color="inherit" variant="outlined" sx={{ borderColor: '#DCE5DE' }}>
          {cancelLabel}
        </Button>
        <Button onClick={handleConfirm} color={confirmColor} variant="contained">
          {confirmLabel}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default ConfirmDialog;
