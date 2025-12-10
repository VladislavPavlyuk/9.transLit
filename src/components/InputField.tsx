import React from 'react';
import type { ChangeEvent } from 'react';

// Props for InputField component

export interface InputFieldProps {
  // Current value of the text field 
  value: string;
  //Callback function to handle value changes 
  onChange: (value: string) => void;
  // Placeholder for the text field 
  placeholder?: string;
  // Field label text 
  label?: string;
}

// Functional component for text input
// Uses Props to receive data from parent component

export const InputField = ({
  value,
  onChange,
  placeholder = 'Enter text for transliteration...',
  label = 'Source Text'
}: InputFieldProps): React.JSX.Element => {
  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>): void => {
    onChange(e.target.value);
  };

  return (
    <div className="input-field">
      <label htmlFor="input-text">{label}</label>
      <textarea
        id="input-text"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        rows={6}
        className="text-input"
      />
    </div>
  );
};

