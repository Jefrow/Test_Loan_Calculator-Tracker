import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const BalanceOverTimeChart = ({ paymentHistory, originalPrincipal }) => {
  const chartData = useMemo(() => {
    if (!paymentHistory || paymentHistory.length === 0) {
      return null;
    }

    // Add initial balance as the starting point
    const data = [
      {
        payment: 0,
        balance: Number(originalPrincipal),
        date: 'Initial'
      }
    ];

    // Add each payment's data
    paymentHistory.forEach((payment) => {
      data.push({
        payment: payment.count,
        balance: Number(payment.newBalance),
        date: payment.paymentDate
      });
    });

    return data;
  }, [paymentHistory, originalPrincipal]);

  if (!chartData) {
    return null;
  }

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{payload[0].payload.date}</p>
          <p className="tooltip-value">Balance: ${payload[0].value.toFixed(2)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="chart-card">
      <h3 className="chart-title">Balance Over Time</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis
            dataKey="payment"
            label={{ value: 'Payment Number', position: 'insideBottom', offset: -5 }}
            tick={{ fontSize: 12 }}
          />
          <YAxis
            label={{ value: 'Balance ($)', angle: -90, position: 'insideLeft' }}
            tick={{ fontSize: 12 }}
            tickFormatter={(value) => `$${value.toFixed(0)}`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            verticalAlign="top"
            height={36}
            iconType="line"
          />
          <Line
            type="monotone"
            dataKey="balance"
            stroke="#667eea"
            strokeWidth={3}
            dot={{ fill: '#667eea', r: 4 }}
            activeDot={{ r: 6 }}
            name="Remaining Balance"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BalanceOverTimeChart;
