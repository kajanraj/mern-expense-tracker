import { LuUtensils, LuTrendingUp, LuTrendingDown, LuTrash2 } from 'react-icons/lu';
import { formatCurrencyWithSign } from '../../../utils/currencyFormatter';


const TransactionInfoCard = ({ title, source, category, icon, date, amount, type, hideDeleteBtn, onDelete }) => {

    const getAmountStyles = () => type === 'income'
      ? 'bg-gradient-to-r from-green-50 to-emerald-50 text-green-600 border border-green-100'
      : 'bg-gradient-to-r from-red-50 to-rose-50 text-red-600 border border-red-100';
    
  return (
    <div className='group relative flex items-center gap-4 mt-2 p-4 rounded-xl hover:bg-linear-to-r hover:from-purple-50/50 hover:to-transparent transition-all duration-300 hover:shadow-sm transaction-item'>
      <div className='w-12 h-12 flex items-center justify-center text-xl text-gray-800 bg-linear-to-br from-gray-100 to-gray-50 rounded-xl shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all duration-300'>
        {icon ? (
          <img src={icon} alt={title} className="w-6 h-6"/>
        ) : (
          <LuUtensils />
        )}
      </div>
 

      <div className='flex-1 flex justify-between items-center'>
        <div>
          <p className='text-sm text-gray-800 font-semibold'>{title}</p>
            
          <p className='text-xs text-gray-400 mt-1'>{date}</p>
        </div>
       
        <div className='flex items-center gap-3'>
          {!hideDeleteBtn && (
            <button className='text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer' onClick={onDelete}>
              <LuTrash2 size={18} />

            </button>
          )}

          <div className={`flex items-center gap-2 px-4 py-2 rounded-xl ${getAmountStyles()} shadow-sm`}
          >
            <h6 className='text-sm font-bold'>
              {formatCurrencyWithSign(amount, type)}
            </h6>
            {type === 'income' ? <LuTrendingUp size={16} /> : <LuTrendingDown size={16} />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionInfoCard