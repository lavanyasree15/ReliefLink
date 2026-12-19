export function formatNumber(val) {
  if (val === null || val === undefined || Number.isNaN(Number(val))) return '0';
  return new Intl.NumberFormat('en-IN').format(Number(val));
}

export function getTodayDateString() {
  return new Date().toISOString().slice(0, 10);
}

export function getNowTimestamp() {
  const now = new Date();
  const date = now.toISOString().slice(0, 10);
  const hours = String(now.getHours()).padStart(2, '0');
  const mins = String(now.getMinutes()).padStart(2, '0');
  return `${date} ${hours}:${mins}`;
}

export function isExpiringSoon(expiryDate, daysThreshold = 7) {
  if (!expiryDate) return false;
  const target = new Date(expiryDate);
  const today = new Date('2026-12-18');
  const diffDays = Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  return diffDays >= 0 && diffDays <= daysThreshold;
}

export function isDateExpired(expiryDate) {
  if (!expiryDate) return false;
  return new Date(expiryDate) < new Date('2026-12-18');
}

export function getDaysRemaining(expiryDate) {
  if (!expiryDate) return null;
  const target = new Date(expiryDate);
  const today = new Date('2026-12-18');
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export function generateId(prefix, existingItems = []) {
  const nextNum = 100 + existingItems.length + Math.floor(Math.random() * 80 + 1);
  return `${prefix}-2026-${nextNum}`;
}
