import React from 'react'
import { LuArrowRight } from 'react-icons/lu'
import TransactionInfoCard from '../Cards/TransactionInfoCard';
import moment from 'moment';

const RecentIncome = ({ transactions, onSeeMore }) => {
  return (
    <div className='card'>
        <div className='flex items-center justify-between mb-6'>
            <div>
              <h5 className='text-lg font-semibold'>Recent Income</h5>
              <p className='text-sm text-gray-500 mt-1'>Your income sources</p>
            </div>

            <button className='card-btn hover:bg-gray-50 transition-colors' onClick={onSeeMore}>
                See All <LuArrowRight className='text-base'/>
            </button>
        </div>

        <div className='space-y-3'>
            {transactions?.slice(0,5)?.map((item) => (
                <TransactionInfoCard
                    key={item._id}
                    title={item.source}
                    icon={item.icon}
                    date={moment(item.date).format("Do MMM YYYY")}
                    amount={item.amount}
                    type="income"
                    hideDeleteBtn
                />
            ))}

        </div>
    </div>
  );
};

export default RecentIncome