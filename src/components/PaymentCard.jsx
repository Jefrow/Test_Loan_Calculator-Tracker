import React from 'react';

const PaymentCard = ({ payment }) => {
  return (
    <div className="payment-card">
      <div className="payment-card-header">
        <span className="payment-card-badge">Payment #{payment.count}</span>
      </div>
      
      <div className="payment-card-body">
        <div className="payment-card-row">
          <span className="payment-card-label">Balance</span>
          <span className="payment-card-value">${payment.balance}</span>
        </div>
        
        <div className="payment-card-row">
          <span className="payment-card-label">Principal Paid</span>
          <span className="payment-card-value highlight-principal">${payment.principalPaid}</span>
        </div>
        
        <div className="payment-card-row">
          <span className="payment-card-label">Interest Paid</span>
          <span className="payment-card-value highlight-interest">${payment.interestPaid}</span>
        </div>
        
        <div className="payment-card-row payment-card-footer">
          <span className="payment-card-label">New Balance</span>
          <span className="payment-card-value highlight-balance">${payment.newBalance}</span>
        </div>
      </div>
    </div>
  );
};

export default PaymentCard;