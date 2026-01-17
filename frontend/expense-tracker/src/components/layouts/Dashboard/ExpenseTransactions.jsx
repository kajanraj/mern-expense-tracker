import React from 'react'
import { LuArrowRight } from 'react-icons/lu';
import TransactionInfoCard from '../Cards/TransactionInfoCard';
import moment from 'moment';


const ExpenseTransactions = ({ transactions, onSeeMore }) => {
  return (
    <div className='card'>
        <div className='flex items-center justify-between mb-6'>
            <div>
              <h3 className='text-lg font-semibold'>Recent Expenses</h3>
              <p className='text-sm text-gray-500 mt-1'>Your spending details</p>
            </div>

            <button className='card-btn hover:bg-gray-50 transition-colors' onClick={onSeeMore}>
                See All <LuArrowRight className="text-base" />
            </button>
        </div>

        <div className='space-y-3'>
            {transactions?.slice(0, 5)?.map((expense) => (
                <TransactionInfoCard
                    key={expense._id}
                    title={expense.category}
                    icon={expense.icon}
                    date={moment(expense.date).format('DD MMM YYYY')}
                    amount={expense.amount}
                    type="expense"
                    hideDeleteBtn
                />
            ))}
        </div>
    </div>
  );
};

export default ExpenseTransactions;