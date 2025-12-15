import React from 'react';

const Payments = ({ paymentInput, onInput, onPayment }) => {
  return (
    <div className="payments">
      <h3 className="section-title">Make Payment</h3>
      
      <div className="payment-form">
        <div className="input-group">
          <label htmlFor="paymentInput" className="input-label">
            Payment Amount
          </label>
          <input
            id="paymentInput"
            name="paymentInput"
            value={paymentInput}
            type="number"
            inputMode="decimal"
            pattern="[0-9]*"
            onChange={onInput}
            className="input-field"
            placeholder="Enter payment amount"
          />
        </div>
        
        <button onClick={onPayment} className="btn btn-primary payment-btn">
          Make Payment
        </button>
      </div>
    </div>
  );
};

export default Payments;
