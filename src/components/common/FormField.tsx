import React from 'react';

interface Props {
  label: string;
  name: string;
  type?: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  options?: { value: string; label: string }[];
  rows?: number;
  placeholder?: string;
  required?: boolean;
}

const FormField: React.FC<Props> = ({ label, name, type = 'text', value, onChange, options, rows, placeholder, required }) => {
  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '10px 14px', background: '#0a0c10',
    border: '1px solid #1e2430', borderRadius: '8px', color: '#e2e8f0',
    fontSize: '14px', outline: 'none', boxSizing: 'border-box',
  };

  return (
    <div style={{ marginBottom: '16px' }}>
      <label style={{ display: 'block', color: '#94a3b8', fontSize: '12px', fontWeight: 600, marginBottom: '6px', letterSpacing: '0.5px' }}>
        {label}{required && <span style={{ color: '#ef4444', marginLeft: '4px' }}>*</span>}
      </label>
      {options ? (
        <select name={name} value={value} onChange={onChange} style={inputStyle}>
          <option value="">Sélectionner...</option>
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      ) : rows ? (
        <textarea name={name} value={value} onChange={onChange} rows={rows} placeholder={placeholder} style={{ ...inputStyle, resize: 'vertical' }} />
      ) : (
        <input name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} style={inputStyle} required={required} />
      )}
    </div>
  );
};

export default FormField;
