import React from 'react';
import CustomPieChart from '../Charts/CustomPieChart';
import { formatCurrency } from '../../../utils/currencyFormatter';

const COLORS = ["#875CF5", "#FA2C37", "#FF6900"];

const FinanceOverview = ({ totalBalance, totalIncome, totalExpense }) => {

    const balanceData = [
        {name: 'Balance', amount: totalBalance },
        {name: 'Expense', amount: totalExpense },
        {name: 'Income', amount: totalIncome }
    ];

  return (
    <div className='card'>
        <div className='flex items-center justify-between'>
            <div>
              <h5 className='text-lg font-semibold'>Finance Overview</h5>
              <p className='text-sm text-gray-500 mt-1'>Your financial breakdown</p>
            </div>
        </div>

        <CustomPieChart
            data={balanceData}
            colors={COLORS}
            label="Total Balance"
            totalAmount={formatCurrency(totalBalance)}
            showTextAnchor
        />
    </div>
  )
}

export default FinanceOverview