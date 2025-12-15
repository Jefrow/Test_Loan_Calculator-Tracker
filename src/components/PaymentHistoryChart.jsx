import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const PaymentHistoryChart = ({ paymentHistory }) => {
  const chartData = useMemo(() => {
    if (!paymentHistory || paymentHistory.length === 0) {
      return null;
    }

    return paymentHistory.map((payment) => ({
      payment: `#${payment.count}`,
      principalPaid: Number(payment.principalPaid),
      interestPaid: Number(payment.interest),
      date: payment.paymentDate
    }));
  }, [paymentHistory]);

  if (!chartData) {
    return null;
  }

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{payload[0].payload.date}</p>
          <p className="tooltip-value" style={{ color: '#667eea' }}>
            Principal: ${payload[0].value.toFixed(2)}
          </p>
          <p className="tooltip-value" style={{ color: '#f56565' }}>
            Interest: ${payload[1].value.toFixed(2)}
          </p>
          <p className="tooltip-total">
            Total: ${(payload[0].value + payload[1].value).toFixed(2)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="chart-card">
      <h3 className="chart-title">Payment Breakdown by Payment</h3>
      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={chartData} margin={{ top: 5, right: 30, left: 60, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis
            dataKey="payment"
            label={{ value: 'Payment Number', position: 'insideBottom', offset: -5 }}
            tick={{ fontSize: 12 }}
          />
          <YAxis
            label={{ value: 'Amount ($)', angle: -90, position: 'insideLeft' }}
            tick={{ fontSize: 12 }}
            tickFormatter={(value) => `$${value.toFixed(0)}`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            verticalAlign="top"
            height={36}
            iconType="rect"
          />
          <Bar dataKey="principalPaid" stackId="a" fill="#667eea" name="Principal Paid" />
          <Bar dataKey="interestPaid" stackId="a" fill="#f56565" name="Interest Paid" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PaymentHistoryChart;
