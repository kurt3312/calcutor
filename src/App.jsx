import { useState } from 'react';
import './App.css';

function App() {
  const [input, setInput] = useState('');

  const appendValue = (value) => {
    if (value === '÷') value = '/';
    setInput((prev) => prev + value);
  };

  const clearInput = () => {
    setInput('');
  };

  const calculate = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput('Error');
    }
  };

  const showFullName = () => {
    setInput('Ian Kurtney S. Yap');
  };

  const buttons = [
    'C', '÷', '*', '-',
    '7', '8', '9', '+',
    '4', '5', '6', '=',
    '1', '2', '3', '0'
  ];

  return (
    <div className="calculator">
      <h2>Calculator of Ian Kurtney S. Yap - IT3B</h2>
      <input type="text" value={input} readOnly className="display" />

      <div className="buttons">
        {buttons.map((btn, index) => (
          <button
            key={index}
            onClick={() => {
              if (btn === 'C') clearInput();
              else if (btn === '=') calculate();
              else appendValue(btn);
            }}
          >
            {btn}
          </button>
        ))}
      </div>

      <button className="surname-btn" onClick={showFullName}>
        Yap
      </button>
    </div>
  );
}

export default App;
