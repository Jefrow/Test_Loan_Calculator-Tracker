import React, { useState, useCallback } from "react";
import StartingInputs from "./components/StartingInputs";
import LoanBreakdown from "./components/LoanBreakdown";
import Payments from "./components/Payments";
import History from "./components/History";
import PrincipalInterestChart from "./components/PrincipalInterestChart";
import BalanceOverTimeChart from "./components/BalanceOverTimeChart";
import PaymentHistoryChart from "./components/PaymentHistoryChart";
import LoanProgress from "./components/LoanProgress";
import ThemeToggle from "./components/ThemeToggle";
import AmortizationSchedule from "./components/AmortizationSchedule";
import { useLocalStorage } from "./hooks/useLocalStorage";
import './styles/Calculator.css';
import './styles/Themes.css';
import './styles/components/Buttons.css';
import './styles/components/Inputs.css';
import './styles/components/LoanBreakdown.css';
import './styles/components/History.css';
import './styles/components/Charts.css';
import { calcInterest, calcBalance,
        calcMinPrincipal, calcMinPay,
        calcNewBalance, calcPrincipalPaid,
        calcFinalPay } from "./utils/calculations"
import { checkInput, checkPayment, nearEdge, currDebt } from "./utils/validations"
import { handleInput, handleSubmit, handlePayment, handleReset } from "./utils/handlers"

const Calculator = () => {
  const [formData, setFormData] = useState({
    principalInput: "",
    interestInput: "",
    paymentInput: "",
  });

  const [loanData, setLoanData] = useLocalStorage("loanCalculator_loanData", {
    principal: "",
    interest: "",
    interestRate: "", // Store the interest rate percentage
    balance: "",
    minPrincipal: "",
    totalPayment: "",
  });

  const [paymentHistory, setPaymentHistory] = useLocalStorage("loanCalculator_paymentHistory", {
    count: 1,
    id: 0,
    payments: [],
  });

  const [warning, setWarning] = useState("");

  const hasActiveLoan = Boolean(loanData.principal);

  const onInput = useCallback(handleInput(setFormData), []);

const onReset = useCallback(
  handleReset(setFormData, setLoanData, setPaymentHistory, setWarning),
  []
);

//Things to fix: 
//refactor the css for easy styling maintainability, and themes switching, 
//add a "dark theme" and "light theme" toggle.


const onSubmit = useCallback(
  handleSubmit(
     formData,
    loanData,
    setLoanData,
    setWarning,
    (input) => checkInput(input, setWarning),
    (principal) => currDebt(principal, setWarning),
    nearEdge,
    calcFinalPay,
    calcMinPrincipal,
    calcInterest,
    calcBalance,
    calcMinPay
  ),
  [formData, loanData, checkInput, currDebt]
);

const onPayment = useCallback(
  handlePayment(
    formData,
    setFormData,
    loanData,
    setLoanData,
    paymentHistory,
    setPaymentHistory,
    setWarning,
    (input) => checkInput(input, setWarning),
    (payment, total, balance) => checkPayment(payment, total, balance, setWarning),
    calcNewBalance,
    calcPrincipalPaid,
    nearEdge,
    calcFinalPay,
    calcMinPrincipal,
    calcBalance,
    calcInterest,
    calcMinPay
  ),
  [formData, loanData, paymentHistory, checkInput, checkPayment]
);
 
  return (
    <div className="calculator-wrapper">
      <ThemeToggle />

      {warning && (
        <div className="warning-message">
          {warning}
        </div>
      )}

      {!hasActiveLoan ? (
        // Landing page - Show only loan input form
        <div className="centered-landing">
          <div className="input-section">
            <StartingInputs
              principalInput={formData.principalInput}
              interestInput={formData.interestInput}
              onInput={onInput}
              onSubmit={onSubmit}
              onReset={onReset}
            />
          </div>
        </div>
      ) : (
        // Active loan view - Show payments, breakdown, and history
        <>
          <div className="calculator-container">
            <div className="input-section">
              <Payments
                paymentInput={formData.paymentInput}
                onInput={onInput}
                onPayment={onPayment}
              />
              <div className="reset-section">
                <button onClick={onReset} className="btn btn-secondary reset-btn">
                  Reset Loan
                </button>
              </div>
            </div>
            
            <div className="breakdown-section">
              <LoanBreakdown
                loanHeading={loanData.principal}
                interestHeading={loanData.interest}
                balance={loanData.balance}
                minPrincipal={loanData.minPrincipal}
                totalPayment={loanData.totalPayment}
              />
            </div>
          </div>

          <AmortizationSchedule
            balance={loanData.principal}
            interestRate={loanData.interestRate}
            monthlyPayment={loanData.totalPayment}
          />

          {paymentHistory.payments.length > 0 && (
            <>
              <LoanProgress
                originalPrincipal={paymentHistory.payments[0]?.prevBalance || loanData.principal}
                currentBalance={loanData.balance}
              />

              <div className="charts-section">
                <PrincipalInterestChart
                  paymentHistory={paymentHistory.payments}
                  currentBalance={loanData.balance}
                  originalPrincipal={paymentHistory.payments[0]?.prevBalance || loanData.principal}
                />

                <BalanceOverTimeChart
                  paymentHistory={paymentHistory.payments}
                  originalPrincipal={paymentHistory.payments[0]?.prevBalance || loanData.principal}
                />

                <div className="chart-full-width">
                  <PaymentHistoryChart paymentHistory={paymentHistory.payments} />
                </div>
              </div>
            </>
          )}

          <div className="history-section">
            <History payments={paymentHistory.payments} />
          </div>
        </>
      )}
    </div>
  );
};

export default Calculator;