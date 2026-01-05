import React from 'react';

const Payments = ({ paymentInput, onInput, onPayment }) => {
  return (
    <div className="payments">
      <h3 className="section-title">Make Payment</h3>

      <form className="payment-form" role="form" aria-label="Payment form" onSubmit={(e) => { e.preventDefault(); onPayment(e); }}>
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
            aria-required="true"
            aria-label="Payment amount in dollars"
          />
        </div>

        <button type="submit" className="btn btn-primary payment-btn" aria-label="Submit payment to reduce loan balance">
          Make Payment
        </button>
      </form>
    </div>
  );
};

export default Payments;
