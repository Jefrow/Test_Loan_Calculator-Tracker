export const calcInterest = (interest, loan) =>
  (((Number(interest) * 0.01) / 12) * Number(loan)).toFixed(2);

export const calcBalance = (interest, loan) =>
  (Number(loan) + ((Number(interest) * 0.01) / 12) * Number(loan)).toFixed(2);

export const calcMinPrincipal = (loan) => (Number(loan) * 0.01).toFixed(2);

export const calcMinPay = (interest, balance) =>
  (
    Number(balance) * 0.01 +
    ((Number(interest) * 0.01) / 12) * Number(balance)
  ).toFixed(2);

export const calcNewBalance = (balance, payment) =>
  (Number(balance) - Number(payment)).toFixed(2);

export const calcPrincipalPaid = (payment, interest) =>
  (Number(payment) - Number(interest)).toFixed(2);

export const calcFinalPay = (balance) =>
  (Number(balance) + Number(balance) * 0.01).toFixed(2);

// Loan Term/Duration Calculations

/**
 * Calculate months until loan is paid off based on consistent payment amount
 * @param {number} balance - Current loan balance
 * @param {number} interestRate - Annual interest rate (e.g., 9.5 for 9.5%)
 * @param {number} monthlyPayment - Monthly payment amount
 * @returns {number} Number of months until paid off
 */
export const calcMonthsUntilPayoff = (balance, interestRate, monthlyPayment) => {
  const principal = Number(balance);
  const monthlyRate = Number(interestRate) * 0.01 / 12;
  const payment = Number(monthlyPayment);

  // If payment is less than or equal to monthly interest, loan will never be paid off
  const monthlyInterest = principal * monthlyRate;
  if (payment <= monthlyInterest) {
    return Infinity;
  }

  // Calculate months using loan amortization formula
  const months = Math.log(payment / (payment - principal * monthlyRate)) / Math.log(1 + monthlyRate);

  return Math.ceil(months);
};

/**
 * Calculate estimated payoff date
 * @param {number} monthsUntilPayoff - Number of months until paid off
 * @returns {Date} Estimated payoff date
 */
export const calcPayoffDate = (monthsUntilPayoff) => {
  if (monthsUntilPayoff === Infinity) {
    return null;
  }

  const today = new Date();
  const payoffDate = new Date(today.setMonth(today.getMonth() + monthsUntilPayoff));
  return payoffDate;
};

/**
 * Calculate total interest paid over loan lifetime
 * @param {number} balance - Current loan balance
 * @param {number} monthsUntilPayoff - Number of months until paid off
 * @param {number} monthlyPayment - Monthly payment amount
 * @returns {string} Total interest paid
 */
export const calcTotalInterest = (balance, monthsUntilPayoff, monthlyPayment) => {
  if (monthsUntilPayoff === Infinity) {
    return 'N/A';
  }

  const totalPaid = Number(monthlyPayment) * monthsUntilPayoff;
  const totalInterest = totalPaid - Number(balance);

  return Math.max(0, totalInterest).toFixed(2);
};

/**
 * Format date to readable string
 * @param {Date} date - Date object
 * @returns {string} Formatted date string (e.g., "January 2026")
 */
export const formatPayoffDate = (date) => {
  if (!date) {
    return 'Never (payment too low)';
  }

  const options = { year: 'numeric', month: 'long' };
  return date.toLocaleDateString('en-US', options);
};

/**
 * Calculate required monthly payment to pay off loan in target months
 * Uses the amortization formula: M = P * [r(1+r)^n] / [(1+r)^n - 1]
 * @param {number} principal - Loan principal amount
 * @param {number} interestRate - Annual interest rate (e.g., 9.5 for 9.5%)
 * @param {number} targetMonths - Desired payoff duration in months
 * @returns {string|null} Required monthly payment, or null if invalid
 */
export const calcPaymentForDuration = (principal, interestRate, targetMonths) => {
  const P = Number(principal);
  const r = Number(interestRate) * 0.01 / 12; // Monthly rate
  const n = Number(targetMonths);

  // Validation
  if (n <= 0 || P <= 0) {
    return null;
  }

  // Edge case: 0% interest
  if (r === 0) {
    return (P / n).toFixed(2);
  }

  // Amortization formula
  const monthlyPayment = P * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

  return monthlyPayment.toFixed(2);
};

/**
 * Validate if target duration is reasonable
 * @param {number} principal - Loan principal
 * @param {number} interestRate - Annual interest rate
 * @param {number} targetMonths - Target payoff months
 * @returns {object} { isValid: boolean, reason: string }
 */
export const validateTargetDuration = (principal, interestRate, targetMonths) => {
  const months = Number(targetMonths);

  // Must be positive
  if (months <= 0) {
    return { isValid: false, reason: 'Duration must be greater than 0 months' };
  }

  // Maximum: 360 months (30 years) is reasonable
  if (months > 360) {
    return { isValid: false, reason: 'Maximum duration is 360 months (30 years)' };
  }

  return { isValid: true };
};
