import React from 'react';

const StartingInputs = ({ principalInput, interestInput, onInput, onSubmit, onReset }) => {
  const inputs = [
    { 
      id: 'principalInput', 
      label: 'Principal', 
      placeholder: '3800', 
      value: principalInput, 
      step: '1'
    },
    { 
      id: 'interestInput', 
      label: 'Interest Rate (%)', 
      placeholder: '9.5', 
      value: interestInput, 
      step: '0.01'
    },
  ];

  return (
    <div className="starting-inputs">
        <h3 className="section-title">Starting Loan</h3>
      
      <div className="inputs-grid">
        {inputs.map((input) => (
          <div className="input-group" key={input.id}>
            <label htmlFor={input.id} className="input-label">
              {input.label}
            </label>
            <input
              id={input.id}
              name={input.id}
              value={input.value}
              placeholder={input.placeholder}
              type="number"
              inputMode="decimal"
              pattern="[0-9]*"
              step={input.step}
              onChange={onInput}
              className="input-field"
            />
          </div>
        ))}
      </div>
      
      <div className="button-group">
        <button onClick={onSubmit} className="btn btn-primary">
          Calculate Loan
        </button>
        <button onClick={onReset} className="btn btn-secondary">
          Clear Fields
        </button>
      </div>
    </div>
  );
};

export default StartingInputs;