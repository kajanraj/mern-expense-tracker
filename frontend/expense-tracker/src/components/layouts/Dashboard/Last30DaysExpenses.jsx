import React, { useEffect, useState } from 'react';
import { prepareExpenseBarChartData } from '../../../utils/helper';
import CustomBarChart from '../../layouts/Charts/CustomBarChart';


const Last30DaysExpenses = ({data}) => {

    const [chartData, setChartData] = useState([]);

    useEffect(() => {
        const result = prepareExpenseBarChartData(data);
        setChartData(result);

        return () => {};
    }, [data]);


  return (
    <div className='card col-span-1'>
        <div className='flex items-center justify-between'>
            <div>
              <h5 className='text-lg font-semibold'>Last 30 Days Expenses</h5>
              <p className='text-sm text-gray-500 mt-1'>Daily spending trend</p>
            </div>
        </div>

        <div className='mt-4'>
          <CustomBarChart data={chartData} />
        </div>
    </div>
  )
}

export default Last30DaysExpenses