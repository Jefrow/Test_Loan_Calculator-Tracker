import React from 'react';
import PaymentItem from './PaymentItem';

const History = ({ payments }) => {
  const headers = ['Payment Date', 'Count', 'Balance', 'Principal Paid', 'Interest Paid', 'New Balance'];

  if (payments.length === 0) {
    return (
      <div className="history">
        <h3 className="section-title">Payment History</h3>
        <div className="no-payments">
          <p>No payments made yet</p>
        </div>
      </div>
    );
  }

  return (
    <div className="history">
      <h3 className="section-title">Payment History</h3>

      <div className="table-container">
        <table className="payment-table">
          <thead>
            <tr>
              {headers.map((header) => (
                <th key={header} className="table-header">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {payments.map((payment) => (
              <PaymentItem key={payment.id} payment={payment} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default History;