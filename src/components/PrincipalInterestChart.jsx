import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const PrincipalInterestChart = ({ paymentHistory, currentBalance, originalPrincipal }) => {
  const chartData = useMemo(() => {
    if (!paymentHistory || paymentHistory.length === 0) {
      return null;
    }

    const totalPrincipalPaid = paymentHistory.reduce(
      (sum, payment) => sum + Number(payment.principalPaid),
      0
    );

    const totalInterestPaid = paymentHistory.reduce(
      (sum, payment) => sum + Number(payment.interest),
      0
    );

    return [
      { name: 'Principal Paid', value: Number(totalPrincipalPaid.toFixed(2)), color: '#667eea' },
      { name: 'Interest Paid', value: Number(totalInterestPaid.toFixed(2)), color: '#f56565' },
      { name: 'Remaining Balance', value: Number(currentBalance), color: '#cbd5e0' }
    ];
  }, [paymentHistory, currentBalance]);

  if (!chartData) {
    return null;
  }

  const COLORS = {
    'Principal Paid': '#667eea',
    'Interest Paid': '#f56565',
    'Remaining Balance': '#cbd5e0'
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{payload[0].name}</p>
          <p className="tooltip-value">${payload[0].value.toFixed(2)}</p>
        </div>
      );
    }
    return null;
  };

  const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    if (percent < 0.05) return null; // Don't show labels for slices less than 5%

    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
    const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? 'start' : 'end'}
        dominantBaseline="central"
        style={{ fontSize: '14px', fontWeight: 'bold' }}
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="chart-card">
      <h3 className="chart-title">Loan Composition</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={renderCustomLabel}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[entry.name]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            verticalAlign="bottom"
            height={36}
            iconType="circle"
            formatter={(value, entry) => `${value}: $${entry.payload.value.toFixed(2)}`}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PrincipalInterestChart;
