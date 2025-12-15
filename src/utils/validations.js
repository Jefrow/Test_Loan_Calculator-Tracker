export const checkInput = (input, setWarning) => {
  if (Number(input) <= 0) {
    setWarning("Inputs must be greater than 0.");
    return false;
  }
  if (isNaN(input)) {
    setWarning("Must be a valid number");
    return false;
  }
  setWarning("");
  return true;
};

export const checkPayment = (payment, totalPayment, balance, setWarning) => {
  if (Number(payment) < Number(totalPayment)) {
    setWarning("Payment is too low.");
    return false;
  } else if (Number(payment) > Number(balance)) {
    setWarning("Payment is too much.");
    return false;
  }
  setWarning("");
  return true;
};

export const nearEdge = (balance) => balance <= 100;

export const currDebt = (principal, setWarning) => {
  if (principal > 0) {
    setWarning("Please click reset to start over.");
    return false;
  }
  setWarning("");
  return true;
};
