import React from 'react';
import { formatCurrency } from '../utils/formatters';

const LoanBreakdown = ({ loanHeading, interestHeading, balance, minPrincipal, totalPayment }) => {
  const breakdownItems = [
    { id: 1, label: 'Principal', value: loanHeading },
    { id: 2, label: 'Interest', value: interestHeading },
    { id: 3, label: 'Total Balance', value: balance },
    { id: 4, label: '1% of Principal', value: minPrincipal },
    { id: 5, label: 'Total Payment', value: totalPayment },
  ];

  return (
    <div className="loan-breakdown">
      <h3 className="section-title">Loan Breakdown</h3>

      <div className="breakdown-grid">
        {breakdownItems.map((item) => (
          <div key={item.id} className="breakdown-item">
            <span className="breakdown-label">{item.label}</span>
            <span className="breakdown-value">
              {item.value ? formatCurrency(item.value) : '--'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LoanBreakdown;