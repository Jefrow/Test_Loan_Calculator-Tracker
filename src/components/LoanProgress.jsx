import React, { useMemo } from 'react';
import { formatCurrency } from '../utils/formatters';

const LoanProgress = ({ originalPrincipal, currentBalance }) => {
  const progressData = useMemo(() => {
    if (!originalPrincipal || !currentBalance) {
      return null;
    }

    const original = Number(originalPrincipal);
    const remaining = Number(currentBalance);
    const paidAmount = original - remaining;
    const percentagePaid = (paidAmount / original) * 100;

    return {
      percentagePaid: Math.min(Math.max(percentagePaid, 0), 100),
      paidAmount: paidAmount,
      remainingAmount: remaining,
      originalAmount: original
    };
  }, [originalPrincipal, currentBalance]);

  if (!progressData) {
    return null;
  }

  return (
    <div className="progress-card">
      <h3 className="progress-title">Loan Payoff Progress</h3>

      <div className="progress-stats">
        <div className="progress-stat">
          <span className="progress-stat-label">Original Loan</span>
          <span className="progress-stat-value">{formatCurrency(progressData.originalAmount)}</span>
        </div>
        <div className="progress-stat">
          <span className="progress-stat-label">Amount Paid</span>
          <span className="progress-stat-value progress-paid">{formatCurrency(progressData.paidAmount)}</span>
        </div>
        <div className="progress-stat">
          <span className="progress-stat-label">Remaining</span>
          <span className="progress-stat-value progress-remaining">{formatCurrency(progressData.remainingAmount)}</span>
        </div>
      </div>

      <div className="progress-bar-container">
        <div className="progress-bar-background">
          <div
            className="progress-bar-fill"
            style={{ width: `${progressData.percentagePaid}%` }}
          >
            {progressData.percentagePaid > 10 && (
              <span className="progress-percentage">
                {progressData.percentagePaid.toFixed(1)}%
              </span>
            )}
          </div>
        </div>
        {progressData.percentagePaid <= 10 && (
          <span className="progress-percentage-outside">
            {progressData.percentagePaid.toFixed(1)}%
          </span>
        )}
      </div>
    </div>
  );
};

export default LoanProgress;
