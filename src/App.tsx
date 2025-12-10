import { useState, useMemo, useEffect } from 'react';
import { InputField } from './components/InputField';
import { OutputField } from './components/OutputField';
import { transliterate } from './utils/transliterate';
import './App.css';

const STORAGE_KEY = 'transliteration-input-text';

/**
 * Main functional component of the application
 * Uses useState hook for state management
 */
function App(): React.JSX.Element {
  // State: stores the input text
  // Uses useState hook to manage component state
  const [inputText, setInputText] = useState<string>('');

  // useEffect: Load saved text from localStorage on component mount
  // This effect runs once when the component is mounted
  useEffect(() => {
    const savedText = localStorage.getItem(STORAGE_KEY);
    if (savedText) {
      setInputText(savedText);
    }
  }, []); // Empty dependency array means this effect runs only once on mount

  // useEffect: Save text to localStorage whenever inputText changes
  // This effect runs every time inputText changes
  useEffect(() => {
    if (inputText) {
      localStorage.setItem(STORAGE_KEY, inputText);
    } else {
      // Clear localStorage if input is empty
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [inputText]); // Runs whenever inputText changes

  // Computed value based on State
  // Uses useMemo for performance optimization
  const transliteratedText = useMemo(() => {
    return transliterate(inputText);
  }, [inputText]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Text Transliteration</h1>
        <p className="subtitle">Convert Cyrillic text to Latin</p>
        <p className="subtitle-small">Supports all Cyrillic alphabets</p>
      </header>
      <main className="app-main">
        <div className="fields-container">
          {/* Passing State and state update function through Props */}
          <InputField
            value={inputText}
            onChange={setInputText}
          />
          {/* Passing computed value through Props */}
          <OutputField
            value={transliteratedText}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
