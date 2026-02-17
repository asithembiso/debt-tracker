import XLSX from 'xlsx';
import { Parser } from 'json2csv';
import Debt from '../models/Debt.js';
import { compareStrategies } from '../utils/debtCalculator.js';

// @desc    Export debts as CSV
// @route   GET /api/export/debts/csv
// @access  Private
export const exportDebtsCSV = async (req, res) => {
  try {
    const debts = await Debt.find({ userId: req.user._id }).sort({ createdAt: -1 });
    
    if (debts.length === 0) {
      return res.status(404).json({ message: 'No debts found to export' });
    }
    
    // Prepare data for CSV
    const csvData = debts.map(debt => ({
      Name: debt.name,
      'Original Amount': debt.principal,
      'Current Balance': debt.currentBalance,
      'Interest Rate (%)': debt.interestRate,
      'Minimum Payment': debt.minimumPayment,
      Category: debt.category.replace('_', ' ').toUpperCase(),
      'Due Date': debt.dueDate ? new Date(debt.dueDate).toLocaleDateString() : 'N/A',
      Notes: debt.notes || '',
      'Created On': new Date(debt.createdAt).toLocaleDateString()
    }));
    
    // Create CSV
    const parser = new Parser();
    const csv = parser.parse(csvData);
    
    // Set headers for download
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename=debts-${Date.now()}.csv`);
    
    res.send(csv);
  } catch (error) {
    console.error('Export CSV error:', error);
    res.status(500).json({ message: 'Error exporting CSV' });
  }
};

// @desc    Export strategy analysis as Excel
// @route   POST /api/export/strategy/excel
// @access  Private
export const exportStrategyExcel = async (req, res) => {
  try {
    const { extraPayment = 0 } = req.body;
    
    const debts = await Debt.find({ userId: req.user._id });
    
    if (debts.length === 0) {
      return res.status(404).json({ message: 'No debts found to export' });
    }
    
    // Prepare debt data for calculation
    const debtData = debts.map(d => ({
      name: d.name,
      currentBalance: d.currentBalance,
      interestRate: d.interestRate,
      minimumPayment: d.minimumPayment
    }));
    
    // Calculate strategies
    const strategies = compareStrategies(debtData, extraPayment);
    
    // Create workbook
    const workbook = XLSX.utils.book_new();
    
    // Sheet 1: Debt Summary
    const summaryData = debts.map(debt => ({
      Name: debt.name,
      'Original Amount': debt.principal,
      'Current Balance': debt.currentBalance,
      'Interest Rate (%)': debt.interestRate,
      'Minimum Payment': debt.minimumPayment,
      Category: debt.category
    }));
    const summarySheet = XLSX.utils.json_to_sheet(summaryData);
    XLSX.utils.book_append_sheet(workbook, summarySheet, 'Debt Summary');
    
    // Sheet 2: Snowball Method Timeline
    const snowballTimeline = strategies.snowball.timeline.map(month => {
      const row = { Month: month.month, 'Total Payment': month.totalPayment.toFixed(2), 'Total Balance': month.totalBalance.toFixed(2), 'Interest Paid': month.interestPaid.toFixed(2) };
      month.debts.forEach(debt => {
        row[`${debt.name} Balance`] = debt.balance.toFixed(2);
      });
      return row;
    });
    const snowballSheet = XLSX.utils.json_to_sheet(snowballTimeline);
    XLSX.utils.book_append_sheet(workbook, snowballSheet, 'Snowball Method');
    
    // Sheet 3: Avalanche Method Timeline
    const avalancheTimeline = strategies.avalanche.timeline.map(month => {
      const row = { Month: month.month, 'Total Payment': month.totalPayment.toFixed(2), 'Total Balance': month.totalBalance.toFixed(2), 'Interest Paid': month.interestPaid.toFixed(2) };
      month.debts.forEach(debt => {
        row[`${debt.name} Balance`] = debt.balance.toFixed(2);
      });
      return row;
    });
    const avalancheSheet = XLSX.utils.json_to_sheet(avalancheTimeline);
    XLSX.utils.book_append_sheet(workbook, avalancheSheet, 'Avalanche Method');
    
    // Sheet 4: Comparison Summary
    const comparisonData = [
      {
        Method: 'Snowball',
        'Total Months': strategies.snowball.totalMonths,
        'Total Interest Paid': strategies.snowball.totalInterestPaid.toFixed(2),
        'Debt Free Date': new Date(strategies.snowball.debtFreeDate).toLocaleDateString(),
        'Payoff Order': strategies.snowball.payoffOrder.join(' → ')
      },
      {
        Method: 'Avalanche',
        'Total Months': strategies.avalanche.totalMonths,
        'Total Interest Paid': strategies.avalanche.totalInterestPaid.toFixed(2),
        'Debt Free Date': new Date(strategies.avalanche.debtFreeDate).toLocaleDateString(),
        'Payoff Order': strategies.avalanche.payoffOrder.join(' → ')
      },
      {
        Method: 'Savings (Avalanche vs Snowball)',
        'Total Months': strategies.comparison.timeSavings,
        'Total Interest Paid': strategies.comparison.interestSavings.toFixed(2),
        'Debt Free Date': '',
        'Payoff Order': `Recommended: ${strategies.comparison.recommendation.toUpperCase()}`
      }
    ];
    const comparisonSheet = XLSX.utils.json_to_sheet(comparisonData);
    XLSX.utils.book_append_sheet(workbook, comparisonSheet, 'Comparison');
    
    // Generate Excel file
    const buffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });
    
    // Set headers for download
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', `attachment; filename=debt-analysis-${Date.now()}.xlsx`);
    
    res.send(buffer);
  } catch (error) {
    console.error('Export Excel error:', error);
    res.status(500).json({ message: 'Error exporting Excel file' });
  }
};
