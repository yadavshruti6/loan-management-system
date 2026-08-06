export const calculateLoan = (amount:number, tenure:number) => {
  const interest = (amount * 12 * tenure) / (365 * 100);
  return {
    interest,
    totalRepayment: amount + interest
  };
};
