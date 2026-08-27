import React, { useState } from 'react';
import Button from './Button';
import './Counter.css';

const Counter = () => {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const increment = () => setCount((prev) => prev + step);
  const decrement = () => setCount((prev) => (prev - step < 0 ? 0 : prev - step));
  const reset = () => setCount(0);

  // Dynamic counter color based on state
  const getCounterClass = () => {
    if (count > 0) return 'counter-positive';
    return 'counter-zero';
  };

  return (
    <div className="counter-card">
      <div className="counter-header">
        <span className="badge">React Hook Demo</span>
        <h2>Counter Application</h2>
      </div>

      <div className={`counter-display ${getCounterClass()}`}>
        <h1>{count}</h1>
        <p>{count === 0 ? 'Start counting' : `Count value: ${count}`}</p>
      </div>

      {/* Step Selector */}
      <div className="step-control">
        <label htmlFor="stepSelect">Step size:</label>
        <select 
          id="stepSelect" 
          value={step} 
          onChange={(e) => setStep(Number(e.target.value))}
        >
          <option value={1}>1</option>
          <option value={5}>5</option>
          <option value={10}>10</option>
        </select>
      </div>

      {/* Button Component Usage */}
      <div className="button-group">
        <Button 
          variant="danger" 
          onClick={decrement} 
          disabled={count === 0}
        >
          - Decrement
        </Button>

        <Button 
          variant="secondary" 
          onClick={reset} 
          disabled={count === 0}
        >
          Reset
        </Button>

        <Button 
          variant="primary" 
          onClick={increment}
        >
          + Increment
        </Button>
      </div>
    </div>
  );
};

export default Counter;