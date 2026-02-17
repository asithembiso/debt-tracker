// Calculate monthly interest for a debt
const calculateMonthlyInterest = (balance, annualRate) => {
  const monthlyRate = annualRate / 100 / 12;
  return balance * monthlyRate;
};

// Calculate debt payoff using Snowball method (smallest balance first)
export const calculateSnowball = (debts, extraPayment = 0) => {
  // Create deep copy of debts
  let debtsCopy = JSON.parse(JSON.stringify(debts));
  
  // Sort by current balance (lowest first)
  debtsCopy.sort((a, b) => a.currentBalance - b.currentBalance);
  
  const timeline = [];
  let month = 0;
  let totalInterestPaid = 0;
  let availableExtra = extraPayment;
  
  while (debtsCopy.some(d => d.currentBalance > 0)) {
    month++;
    const monthData = {
      month,
      debts: [],
      totalPayment: 0,
      totalBalance: 0,
      interestPaid: 0
    };
    
    // Process each debt
    for (let debt of debtsCopy) {
      if (debt.currentBalance <= 0) {
        monthData.debts.push({
          name: debt.name,
          balance: 0,
          payment: 0,
          interest: 0,
          principal: 0
        });
        continue;
      }
      
      // Calculate interest for this month
      const interest = calculateMonthlyInterest(debt.currentBalance, debt.interestRate);
      totalInterestPaid += interest;
      monthData.interestPaid += interest;
      
      // Determine payment amount
      let payment = debt.minimumPayment;
      
      // If this is the target debt (first with balance), add extra payment
      const isTarget = debtsCopy.find(d => d.currentBalance > 0)?.name === debt.name;
      if (isTarget && availableExtra > 0) {
        payment += availableExtra;
      }
      
      // Don't pay more than the balance + interest
      payment = Math.min(payment, debt.currentBalance + interest);
      
      // Calculate principal paid
      const principalPaid = payment - interest;
      
      // Update balance
      debt.currentBalance = Math.max(0, debt.currentBalance + interest - payment);
      
      monthData.totalPayment += payment;
      monthData.totalBalance += debt.currentBalance;
      
      monthData.debts.push({
        name: debt.name,
        balance: debt.currentBalance,
        payment: payment,
        interest: interest,
        principal: principalPaid
      });
      
      // If debt is paid off, add its minimum to extra payment pool
      if (debt.currentBalance === 0 && isTarget) {
        availableExtra += debt.minimumPayment;
      }
    }
    
    timeline.push(monthData);
    
    // Safety check - prevent infinite loop
    if (month > 1200) { // 100 years
      break;
    }
  }
  
  const debtFreeDate = new Date();
  debtFreeDate.setMonth(debtFreeDate.getMonth() + month);
  
  return {
    method: 'snowball',
    timeline,
    totalInterestPaid: Math.round(totalInterestPaid * 100) / 100,
    totalMonths: month,
    debtFreeDate: debtFreeDate.toISOString(),
    payoffOrder: debtsCopy.map(d => d.name)
  };
};

// Calculate debt payoff using Avalanche method (highest interest first)
export const calculateAvalanche = (debts, extraPayment = 0) => {
  // Create deep copy of debts
  let debtsCopy = JSON.parse(JSON.stringify(debts));
  
  // Sort by interest rate (highest first)
  debtsCopy.sort((a, b) => b.interestRate - a.interestRate);
  
  const timeline = [];
  let month = 0;
  let totalInterestPaid = 0;
  let availableExtra = extraPayment;
  
  while (debtsCopy.some(d => d.currentBalance > 0)) {
    month++;
    const monthData = {
      month,
      debts: [],
      totalPayment: 0,
      totalBalance: 0,
      interestPaid: 0
    };
    
    // Process each debt
    for (let debt of debtsCopy) {
      if (debt.currentBalance <= 0) {
        monthData.debts.push({
          name: debt.name,
          balance: 0,
          payment: 0,
          interest: 0,
          principal: 0
        });
        continue;
      }
      
      // Calculate interest for this month
      const interest = calculateMonthlyInterest(debt.currentBalance, debt.interestRate);
      totalInterestPaid += interest;
      monthData.interestPaid += interest;
      
      // Determine payment amount
      let payment = debt.minimumPayment;
      
      // If this is the target debt (first with balance), add extra payment
      const isTarget = debtsCopy.find(d => d.currentBalance > 0)?.name === debt.name;
      if (isTarget && availableExtra > 0) {
        payment += availableExtra;
      }
      
      // Don't pay more than the balance + interest
      payment = Math.min(payment, debt.currentBalance + interest);
      
      // Calculate principal paid
      const principalPaid = payment - interest;
      
      // Update balance
      debt.currentBalance = Math.max(0, debt.currentBalance + interest - payment);
      
      monthData.totalPayment += payment;
      monthData.totalBalance += debt.currentBalance;
      
      monthData.debts.push({
        name: debt.name,
        balance: debt.currentBalance,
        payment: payment,
        interest: interest,
        principal: principalPaid
      });
      
      // If debt is paid off, add its minimum to extra payment pool
      if (debt.currentBalance === 0 && isTarget) {
        availableExtra += debt.minimumPayment;
      }
    }
    
    timeline.push(monthData);
    
    // Safety check - prevent infinite loop
    if (month > 1200) { // 100 years
      break;
    }
  }
  
  const debtFreeDate = new Date();
  debtFreeDate.setMonth(debtFreeDate.getMonth() + month);
  
  return {
    method: 'avalanche',
    timeline,
    totalInterestPaid: Math.round(totalInterestPaid * 100) / 100,
    totalMonths: month,
    debtFreeDate: debtFreeDate.toISOString(),
    payoffOrder: debtsCopy.map(d => d.name)
  };
};

// Compare both methods
export const compareStrategies = (debts, extraPayment = 0) => {
  const snowball = calculateSnowball(debts, extraPayment);
  const avalanche = calculateAvalanche(debts, extraPayment);
  
  return {
    snowball,
    avalanche,
    comparison: {
      interestSavings: Math.round((snowball.totalInterestPaid - avalanche.totalInterestPaid) * 100) / 100,
      timeSavings: snowball.totalMonths - avalanche.totalMonths,
      recommendation: avalanche.totalInterestPaid < snowball.totalInterestPaid ? 'avalanche' : 'snowball'
    }
  };
};
