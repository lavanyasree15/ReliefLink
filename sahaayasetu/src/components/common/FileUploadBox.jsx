import React, { useRef } from 'react';
import { Upload, FileText, X } from 'lucide-react';

export function FileUploadBox({
  label = 'Upload Registration Document',
  helperText = 'Accepted formats: PDF, PNG, JPG (max 5 MB)',
  file,
  onFileSelect,
  error,
}) {
  const inputRef = useRef(null);

  const handleChange = (e) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    const sizeKB = Math.round(selected.size / 1024);
    const sizeLabel = sizeKB > 1024 ? `${(sizeKB / 1024).toFixed(1)} MB` : `${sizeKB} KB`;
    const isImage = selected.type.startsWith('image/');
    const previewUrl = isImage ? URL.createObjectURL(selected) : null;
    onFileSelect({
      name: selected.name,
      size: selected.size,
      sizeLabel,
      type: selected.type || 'application/pdf',
      previewUrl,
    });
  };

  return (
    <div>
      <label className="block text-[13px] font-medium text-[#24312B] mb-1.5">
        {label}
      </label>

      {!file ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className={`w-full border border-dashed rounded-lg p-5 text-center transition-colors cursor-pointer bg-[#F7F9F7] hover:bg-[#E8F1EB]/60 ${
            error ? 'border-[#D94848]' : 'border-[#B9C9BE] hover:border-[#245B45]'
          }`}
        >
          <div className="w-10 h-10 rounded-lg bg-white border border-[#DCE5DE] text-[#245B45] flex items-center justify-center mx-auto mb-2.5">
            <Upload size={18} />
          </div>
          <div className="text-[13px] font-medium text-[#24312B]">
            Click to select verification document
          </div>
          <div className="text-[12px] text-[#64748B] mt-1">{helperText}</div>
        </button>
      ) : (
        <div className="border border-[#DCE5DE] rounded-lg p-3.5 bg-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {file.previewUrl ? (
              <img
                src={file.previewUrl}
                alt={file.name}
                className="w-11 h-11 rounded object-cover border border-[#DCE5DE] shrink-0"
              />
            ) : (
              <div className="w-11 h-11 rounded bg-[#E8F1EB] text-[#245B45] flex items-center justify-center shrink-0">
                <FileText size={20} />
              </div>
            )}
            <div className="min-w-0">
              <div className="text-[13px] font-medium text-[#24312B] truncate">
                {file.name}
              </div>
              <div className="text-[12px] text-[#64748B] tabular-nums">
                {file.sizeLabel} · Ready for verification upload
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              if (inputRef.current) inputRef.current.value = '';
              onFileSelect(null);
            }}
            className="p-1.5 rounded-md text-[#64748B] hover:text-[#D94848] hover:bg-[#FDECEC] transition-colors cursor-pointer"
            aria-label="Remove uploaded document"
          >
            <X size={16} />
          </button>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.png,.jpg,.jpeg"
        onChange={handleChange}
        className="hidden"
      />
      {error && <p className="mt-1.5 text-[12px] text-[#D94848]">{error}</p>}
    </div>
  );
}

export default FileUploadBox;
