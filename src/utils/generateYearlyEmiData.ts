
export interface YearlyEmiData {
  year: number;
  principalPaid: number;
  interestPaid: number;
  remainingBalance: number;
}

export const generateYearlyEmiData = (
  principal: number,
  annualRate: number,
  tenureMonths: number,
  emi: number
): YearlyEmiData[] => {
  const r = annualRate / 12 / 100;
  let balance = principal;
  let yearlyData: YearlyEmiData[] = [];

  let currentYear = 1;
  let principalYearly = 0;
  let interestYearly = 0;

  for (let month = 1; month <= tenureMonths; month++) {
    const interestForMonth = balance * r;
    const principalForMonth = emi - interestForMonth;

    balance -= principalForMonth;

    principalYearly += principalForMonth;
    interestYearly += interestForMonth;

    // End of year OR last month
    if (month % 12 === 0 || month === tenureMonths) {
      yearlyData.push({
        year: currentYear,
        principalPaid: Number(principalYearly.toFixed(2)),
        interestPaid: Number(interestYearly.toFixed(2)),
        remainingBalance: Number(Math.max(balance, 0).toFixed(2)),
      });

      currentYear++;
      principalYearly = 0;
      interestYearly = 0;
    }
  }

  return yearlyData;
};
