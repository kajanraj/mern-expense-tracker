import React, { useEffect, useState } from 'react'
import CustomPieChart from '../Charts/CustomPieChart'
import { formatCurrency } from '../../../utils/currencyFormatter';


const COLORS = ['#875CF5', '#FA2C37', '#FF6900', '#4f39f6'];

const RecentIncomeWithChart = ({ data, totalIncome }) => {

    const [chartData, setChartData] = useState([]);

    const prepareChartData = () => {
        if (!data || !Array.isArray(data)) {
            setChartData([]);
            return;
        }
        const dataArr = data.map((item) => ({
            name: item.source,
            amount: item.amount,
        }));

        setChartData(dataArr);
    };


    useEffect(() => {
        prepareChartData();
    }, [data]);


  return (
    <div className='card pt-6' >
        <div className='flex items-center justify-between'>
            <div>
              <h5 className='text-lg font-semibold'>Last 60 Days Income</h5>
              <p className='text-sm text-gray-500 mt-1'>Income breakdown by source</p>
            </div>
        </div>

        <div className='mt-4'>
            <CustomPieChart
                data={chartData}
                label="Last 60 Days Income"
                totalAmount={formatCurrency(totalIncome)}
                showTextAnchor
                colors={COLORS}
            />
        </div>
    </div>
  )
}
    
export default RecentIncomeWithChart;
