import React from 'react';

// Props for OutputField component
export interface OutputFieldProps {
  // Value to display in the output field 
  value: string;
  // Field label text 
  label?: string;
  // Placeholder for the text field 
  placeholder?: string;
}

// Functional component for displaying transliterated text
// Uses Props to receive data from parent component
export const OutputField = ({
  value,
  label = 'Transliterated Text',
  placeholder = 'Transliterated text will appear here...'
}: OutputFieldProps): React.JSX.Element => {
  return (
    <div className="output-field">
      <label htmlFor="output-text">{label}</label>
      <textarea
        id="output-text"
        value={value}
        readOnly
        placeholder={placeholder}
        rows={6}
        className="text-output"
      />
    </div>
  );
};

