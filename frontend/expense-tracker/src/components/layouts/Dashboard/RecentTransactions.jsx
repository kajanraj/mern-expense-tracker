import React from 'react'
import { LuArrowRight } from 'react-icons/lu';
import moment from 'moment';
import TransactionInfoCard from '../Cards/TransactionInfoCard';


const RecentTransactions = ({ transactions, onSeeMore }) => {
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h5 className="text-lg font-semibold">Recent Transactions</h5>
          <p className='text-sm text-gray-500 mt-1'>Your latest activity</p>
        </div>

        <button className="card-btn hover:bg-gray-50 transition-colors" onClick={onSeeMore}>
          See All <LuArrowRight className="text-base" />
        </button>
      </div>

      <div className='space-y-3'>
        {transactions?.slice(0, 5)?.map((item) => (
            <TransactionInfoCard key={item._id} title={item.title == 'expense' ? item.category : item.source} 
            icon={item.icon}
            date={moment(item.date).format('DD MMM YYYY')}
            amount={item.amount} 
            type={item.type}
            hideDeleteBtn
            />
        ))}
      </div>
    </div>
  );
};


export default RecentTransactions