import React from 'react';
import { formatCurrency } from '../utils/formatters';

const PaymentItem = ({ payment }) => {
  const { paymentDate, count, prevBalance, principalPaid, interest, newBalance } = payment;

  const values = [
    paymentDate,
    count,
    formatCurrency(prevBalance),
    formatCurrency(principalPaid),
    formatCurrency(interest),
    formatCurrency(newBalance)
  ];

  return (
    <tr className="table-row">
      {values.map((value, index) => (
        <td key={index} className="table-cell">
          {value}
        </td>
      ))}
    </tr>
  );
};

export default PaymentItem;