const StartingInputs = ({
  principalInput,
  interestInput,
  onInput,
  onSubmit,
  onReset
}) => {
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
    <div className="starting-inputs" role="form" aria-label="Loan setup form">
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
              aria-required="true"
            />
          </div>
        ))}
      </div>

      <div className="button-group" role="group" aria-label="Loan setup actions">
        <button onClick={onSubmit} className="btn btn-primary" aria-label="Calculate and create loan">
          Calculate Loan
        </button>
        <button onClick={onReset} className="btn btn-secondary" aria-label="Clear all input fields">
          Clear Fields
        </button>
      </div>
    </div>
  );
};

export default StartingInputs;