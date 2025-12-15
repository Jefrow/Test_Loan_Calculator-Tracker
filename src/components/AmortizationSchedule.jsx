import React, { useMemo } from 'react';
import {
  calcMonthsUntilPayoff,
  calcPayoffDate,
  formatPayoffDate,
  calcTotalInterest
} from '../utils/calculations';
import { formatCurrency } from '../utils/formatters';
import '../styles/components/AmortizationSchedule.css';

const AmortizationSchedule = ({ balance, interestRate, monthlyPayment }) => {
  const scheduleData = useMemo(() => {
    if (!balance || !interestRate || !monthlyPayment) {
      return null;
    }

    const months = calcMonthsUntilPayoff(balance, interestRate, monthlyPayment);

    if (months === Infinity) {
      return {
        isPayable: false,
        months: 'Never',
        payoffDate: 'Never',
        totalInterest: 'N/A',
        totalPaid: 'N/A',
        numberOfPayments: 'Never'
      };
    }

    const payoffDate = calcPayoffDate(months);
    const totalInterestRaw = Number(calcTotalInterest(balance, interestRate, monthlyPayment, months));
    const totalPaid = Number(balance) + totalInterestRaw;

    return {
      isPayable: true,
      months: Math.ceil(months),
      payoffDate: formatPayoffDate(payoffDate),
      totalInterest: totalInterestRaw,
      totalPaid: totalPaid,
      numberOfPayments: Math.ceil(months)
    };
  }, [balance, interestRate, monthlyPayment]);

  if (!scheduleData) {
    return null;
  }

  const scheduleItems = [
    {
      id: 1,
      label: 'Number of Payments',
      value: scheduleData.numberOfPayments,
      highlight: !scheduleData.isPayable
    },
    {
      id: 2,
      label: 'Months to Payoff',
      value: scheduleData.months,
      highlight: !scheduleData.isPayable
    },
    {
      id: 3,
      label: 'Estimated Payoff Date',
      value: scheduleData.payoffDate,
      highlight: !scheduleData.isPayable
    },
    {
      id: 4,
      label: 'Total Interest',
      value: scheduleData.isPayable ? formatCurrency(scheduleData.totalInterest) : scheduleData.totalInterest,
      highlight: false
    },
    {
      id: 5,
      label: 'Total Amount Paid',
      value: scheduleData.isPayable ? formatCurrency(scheduleData.totalPaid) : scheduleData.totalPaid,
      highlight: false
    }
  ];

  return (
    <div className="amortization-schedule">
      <h3 className="section-title">
        Payoff Schedule
        <span className="subtitle">Based on minimum monthly payment</span>
      </h3>

      <div className="schedule-grid">
        {scheduleItems.map((item) => (
          <div
            key={item.id}
            className={`schedule-item ${item.highlight ? 'schedule-item-warning' : ''}`}
          >
            <div className="schedule-content">
              <span className="schedule-label">{item.label}</span>
              <span className="schedule-value">{item.value}</span>
            </div>
          </div>
        ))}
      </div>

      {!scheduleData.isPayable && (
        <div className="schedule-warning">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
            <line x1="12" y1="9" x2="12" y2="13"></line>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
          <p>Your minimum payment is too low to pay off this loan. The monthly interest exceeds your payment amount.</p>
        </div>
      )}

      {scheduleData.isPayable && (
        <div className="schedule-info">
          <p>
            By making consistent monthly payments of <strong>{formatCurrency(monthlyPayment)}</strong>,
            you'll pay off your loan in <strong>{scheduleData.months} months</strong> and pay a total of{' '}
            <strong>{formatCurrency(scheduleData.totalInterest)}</strong> in interest.
          </p>
        </div>
      )}
    </div>
  );
};

export default AmortizationSchedule;
