import React from 'react';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  copyable?: boolean;
}

export const TextArea: React.FC<TextAreaProps> = ({ label, copyable, className = '', value, ...props }) => {
  const handleCopy = () => {
    if (typeof value === 'string' && value) {
      navigator.clipboard.writeText(value);
      // Optional: Add toast notification logic here
    }
  };

  return (
    <div className="flex flex-col gap-2 w-full">
      {label && (
        <div className="flex justify-between items-center">
          <label className="text-sm font-semibold text-slate-400">{label}</label>
          {copyable && value && (
            <button 
              onClick={handleCopy}
              className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
            >
              复制内容
            </button>
          )}
        </div>
      )}
      <textarea
        className={`w-full bg-slate-900/50 border border-slate-700 rounded-lg p-3 text-sm text-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-600 font-mono ${className}`}
        value={value}
        {...props}
      />
    </div>
  );
};