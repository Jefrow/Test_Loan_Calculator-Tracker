// utils/calculatorHandlers.js

export const handleInput = (setFormData) => (e) => {
  const { name, value } = e.target;
  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));
};

export const handleReset =
  (setFormData, setLoanData, setPaymentHistory, setWarning) => (e) => {
    e.preventDefault();
    setFormData({
      principalInput: "",
      interestInput: "",
      paymentInput: "",
    });
    setLoanData({
      principal: "",
      interest: "",
      interestRate: "",
      balance: "",
      minPrincipal: "",
      totalPayment: "",
    });
    setPaymentHistory({
      count: 1,
      id: 0,
      payments: [],
    });
    setWarning("");
  };

export const handleSubmit =
  (
    formData,
    loanData,
    setLoanData,
    setWarning,
    checkInput,
    currDebt,
    nearEdge,
    calcFinalPay,
    calcMinPrincipal,
    calcInterest,
    calcBalance,
    calcMinPay
  ) =>
  (e) => {
    e.preventDefault();

    if (
      !checkInput(formData.principalInput) ||
      !checkInput(formData.interestInput) ||
      !currDebt(loanData.principal)
    ) {
      return;
    }

    let principal, interest, balance, minPrincipal, totalPayment;

    if (nearEdge(formData.principalInput)) {
      principal = formData.principalInput;
      interest = 0;
      balance = calcFinalPay(formData.principalInput);
      minPrincipal = calcMinPrincipal(formData.principalInput);
      totalPayment = calcFinalPay(formData.principalInput);
    } else {
      principal = formData.principalInput;
      interest = calcInterest(formData.interestInput, formData.principalInput);
      balance = calcBalance(formData.interestInput, formData.principalInput);
      minPrincipal = calcMinPrincipal(formData.principalInput);
      totalPayment = calcMinPay(
        formData.interestInput,
        formData.principalInput
      );
    }

    setLoanData({
      principal,
      interest,
      interestRate: formData.interestInput, // Store the interest rate percentage
      balance,
      minPrincipal,
      totalPayment,
    });
  };

export const handlePayment =
  (
    formData,
    setFormData,
    loanData,
    setLoanData,
    paymentHistory,
    setPaymentHistory,
    setWarning,
    checkInput,
    checkPayment,
    calcNewBalance,
    calcPrincipalPaid,
    nearEdge,
    calcFinalPay,
    calcMinPrincipal,
    calcBalance,
    calcInterest,
    calcMinPay
  ) =>
  (e) => {
    e.preventDefault();

    if (
      !checkInput(formData.paymentInput) ||
      !checkPayment(
        formData.paymentInput,
        loanData.totalPayment,
        loanData.balance
      )
    ) {
      return;
    }

    const newBalance = calcNewBalance(loanData.balance, formData.paymentInput);
    const principalPaid = calcPrincipalPaid(
      formData.paymentInput,
      loanData.interest
    );

    let balance, interest, minPrincipal, totalPayment;

    if (nearEdge(newBalance)) {
      balance = calcFinalPay(newBalance);
      interest = 0;
      minPrincipal = calcMinPrincipal(newBalance);
      totalPayment = calcFinalPay(newBalance);
    } else {
      balance = calcBalance(loanData.interestRate, newBalance);
      interest = calcInterest(loanData.interestRate, newBalance);
      minPrincipal = calcMinPrincipal(newBalance);
      totalPayment = calcMinPay(loanData.interestRate, newBalance);
    }

    const newPayment = {
      id: paymentHistory.id,
      paymentDate: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }),
      count: paymentHistory.count,
      prevBalance: loanData.balance,
      interest: loanData.interest,
      principalPaid,
      newBalance,
    };

    setPaymentHistory((prev) => ({
      id: prev.id + 1,
      count: prev.count + 1,
      payments: [...prev.payments, newPayment],
    }));

    setLoanData({
      principal: newBalance,
      interest,
      interestRate: loanData.interestRate, // Maintain the interest rate percentage
      balance,
      minPrincipal,
      totalPayment,
    });

    setFormData((prev) => ({
      ...prev,
      paymentInput: "",
    }));
  };
