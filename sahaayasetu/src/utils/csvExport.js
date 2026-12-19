/**
 * Generates and triggers download of a clean CSV file from structured frontend records.
 */
export function exportToCsv(filename, columns, rows) {
  if (!rows || !rows.length) {
    return false;
  }

  const escapeValue = (val) => {
    const str = val === null || val === undefined ? '' : String(val);
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const headerLine = columns.map((col) => escapeValue(col.label)).join(',');
  const dataLines = rows.map((row) =>
    columns.map((col) => escapeValue(typeof col.accessor === 'function' ? col.accessor(row) : row[col.key])).join(',')
  );

  const csvContent = [headerLine, ...dataLines].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  return true;
}
