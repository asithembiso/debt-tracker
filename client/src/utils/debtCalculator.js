// Client-side debt calculator for guest mode

const calculateMonthlyInterest = (balance, annualRate) => {
  const monthlyRate = annualRate / 100 / 12
  return balance * monthlyRate
}

export const calculateSnowball = (debts, extraPayment = 0) => {
  let debtsCopy = JSON.parse(JSON.stringify(debts))
  debtsCopy.sort((a, b) => a.currentBalance - b.currentBalance)
  
  const timeline = []
  let month = 0
  let totalInterestPaid = 0
  let availableExtra = extraPayment
  
  while (debtsCopy.some(d => d.currentBalance > 0) && month < 1200) {
    month++
    const monthData = {
      month,
      debts: [],
      totalPayment: 0,
      totalBalance: 0,
      interestPaid: 0
    }
    
    for (let debt of debtsCopy) {
      if (debt.currentBalance <= 0) {
        monthData.debts.push({
          name: debt.name,
          balance: 0,
          payment: 0,
          interest: 0,
          principal: 0
        })
        continue
      }
      
      const interest = calculateMonthlyInterest(debt.currentBalance, debt.interestRate)
      totalInterestPaid += interest
      monthData.interestPaid += interest
      
      let payment = debt.minimumPayment
      const isTarget = debtsCopy.find(d => d.currentBalance > 0)?.name === debt.name
      if (isTarget && availableExtra > 0) {
        payment += availableExtra
      }
      
      payment = Math.min(payment, debt.currentBalance + interest)
      const principalPaid = payment - interest
      debt.currentBalance = Math.max(0, debt.currentBalance + interest - payment)
      
      monthData.totalPayment += payment
      monthData.totalBalance += debt.currentBalance
      
      monthData.debts.push({
        name: debt.name,
        balance: debt.currentBalance,
        payment,
        interest,
        principal: principalPaid
      })
      
      if (debt.currentBalance === 0 && isTarget) {
        availableExtra += debt.minimumPayment
      }
    }
    
    timeline.push(monthData)
  }
  
  const debtFreeDate = new Date()
  debtFreeDate.setMonth(debtFreeDate.getMonth() + month)
  
  return {
    method: 'snowball',
    timeline,
    totalInterestPaid: Math.round(totalInterestPaid * 100) / 100,
    totalMonths: month,
    debtFreeDate: debtFreeDate.toISOString(),
    payoffOrder: debtsCopy.map(d => d.name)
  }
}

export const calculateAvalanche = (debts, extraPayment = 0) => {
  let debtsCopy = JSON.parse(JSON.stringify(debts))
  debtsCopy.sort((a, b) => b.interestRate - a.interestRate)
  
  const timeline = []
  let month = 0
  let totalInterestPaid = 0
  let availableExtra = extraPayment
  
  while (debtsCopy.some(d => d.currentBalance > 0) && month < 1200) {
    month++
    const monthData = {
      month,
      debts: [],
      totalPayment: 0,
      totalBalance: 0,
      interestPaid: 0
    }
    
    for (let debt of debtsCopy) {
      if (debt.currentBalance <= 0) {
        monthData.debts.push({
          name: debt.name,
          balance: 0,
          payment: 0,
          interest: 0,
          principal: 0
        })
        continue
      }
      
      const interest = calculateMonthlyInterest(debt.currentBalance, debt.interestRate)
      totalInterestPaid += interest
      monthData.interestPaid += interest
      
      let payment = debt.minimumPayment
      const isTarget = debtsCopy.find(d => d.currentBalance > 0)?.name === debt.name
      if (isTarget && availableExtra > 0) {
        payment += availableExtra
      }
      
      payment = Math.min(payment, debt.currentBalance + interest)
      const principalPaid = payment - interest
      debt.currentBalance = Math.max(0, debt.currentBalance + interest - payment)
      
      monthData.totalPayment += payment
      monthData.totalBalance += debt.currentBalance
      
      monthData.debts.push({
        name: debt.name,
        balance: debt.currentBalance,
        payment,
        interest,
        principal: principalPaid
      })
      
      if (debt.currentBalance === 0 && isTarget) {
        availableExtra += debt.minimumPayment
      }
    }
    
    timeline.push(monthData)
  }
  
  const debtFreeDate = new Date()
  debtFreeDate.setMonth(debtFreeDate.getMonth() + month)
  
  return {
    method: 'avalanche',
    timeline,
    totalInterestPaid: Math.round(totalInterestPaid * 100) / 100,
    totalMonths: month,
    debtFreeDate: debtFreeDate.toISOString(),
    payoffOrder: debtsCopy.map(d => d.name)
  }
}

export const compareStrategies = (debts, extraPayment = 0) => {
  const snowball = calculateSnowball(debts, extraPayment)
  const avalanche = calculateAvalanche(debts, extraPayment)
  
  return {
    snowball,
    avalanche,
    comparison: {
      interestSavings: Math.round((snowball.totalInterestPaid - avalanche.totalInterestPaid) * 100) / 100,
      timeSavings: snowball.totalMonths - avalanche.totalMonths,
      recommendation: avalanche.totalInterestPaid < snowball.totalInterestPaid ? 'avalanche' : 'snowball'
    }
  }
}
