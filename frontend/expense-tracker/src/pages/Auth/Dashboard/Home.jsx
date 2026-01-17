import React, { useEffect } from 'react'
import DashboardLayout from '../../../components/layouts/DashboardLayout';
import { useUserAuth } from '../../../hooks/useUserAuth';
import axiosInstance from '../../../utils/axiosInstance';
import { API_PATHS } from '../../../utils/apiPaths';
import { useNavigate } from 'react-router-dom';
import InfoCard from '../../../components/layouts/Cards/InfoCard';
import { IoMdCard } from 'react-icons/io';
import { addThousandsSeparator } from '../../../utils/helper';
import { formatCurrency } from '../../../utils/currencyFormatter';
import RecentTransactions from '../../../components/layouts/Dashboard/RecentTransactions';
import FinanceOverview from '../../../components/layouts/Dashboard/FinanceOverview';
import ExpenseTransactions from '../../../components/layouts/Dashboard/ExpenseTransactions';
import Last30DaysExpenses from '../../../components/layouts/Dashboard/Last30DaysExpenses';
import RecentIncomeWithChart from '../../../components/layouts/Dashboard/RecentIncomeWithChart';
import RecentIncome from '../../../components/layouts/Dashboard/RecentIncome';
import { LuArrowUp, LuArrowDown, LuTrendingUp, LuTrendingDown, LuCalendar, LuRefreshCw } from 'react-icons/lu';
import { MdCheckCircle } from 'react-icons/md';

const Home = () => {
  useUserAuth();

  const navigate = useNavigate();

  const [dashboardData, setDashboardData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [refreshing, setRefreshing] = React.useState(false);

  const fetchDashboardData = async () => {
    setLoading(true);
    
    try {
      const response = await axiosInstance.get(
        `${API_PATHS.DASHBOARD.GET_DATA}`
      );

      if (response.data){
        setDashboardData(response.data);
      }
    } catch (error) {
          console.log("Error fetching dashboard data:", error);
    } finally {
          setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchDashboardData();
    setRefreshing(false);
  };

  useEffect(() => {
    fetchDashboardData();
    return () => {};
  }, []);

  // Calculate percentage changes (mock data, update with real data from API)
  const incomeChange = dashboardData?.totalIncome ? 12.5 : 0;
  const expenseChange = dashboardData?.totalExpense ? -8.3 : 0;
  const savingsRate = dashboardData?.totalIncome ? Math.round(((dashboardData.totalIncome - dashboardData.totalExpense) / dashboardData.totalIncome) * 100) : 0;
  
  // Loading skeleton component with shimmer effect
  const SkeletonCard = () => (
    <div className='bg-white p-7 rounded-2xl shadow-lg border border-gray-100'>
      <div className='flex items-start justify-between mb-3'>
        <div className='skeleton h-4 w-24'></div>
        <div className='skeleton h-10 w-10 rounded-lg'></div>
      </div>
      <div className='skeleton h-10 w-36 mb-2'></div>
      <div className='skeleton h-3 w-28'></div>
    </div>
  );

  return (
    <DashboardLayout activeMenu="Dashboard ">
      <div className='py-8 px-2'>
        {/* Professional Header with Refresh */}
        <div className='flex items-center justify-between mb-10'>
          <div>
            <h1 className='text-5xl font-bold text-gray-900 mb-1'>Financial Dashboard</h1>
            <div className='flex items-center gap-2 text-gray-500 text-sm'>
              <LuCalendar size={16} />
              <p>Real-time financial overview & analytics</p>
            </div>
          </div>
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className='p-3 rounded-lg bg-linear-to-r from-purple-500 to-purple-600 text-white hover:from-purple-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-70'
            title="Refresh data"
          >
            <LuRefreshCw size={20} className={refreshing ? 'animate-spin' : ''} />
          </button>
        </div>

        {/* Key Performance Indicators - Premium Cards */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-10'>
          {loading ? (
            <>
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </>
          ) : (
            <>
              {/* Total Balance Card */}
              <div className='group relative bg-linear-to-br from-slate-50 to-slate-100 p-7 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 hover:border-purple-300 animate-slide-in-up'>
                <div className='absolute inset-0 bg-linear-to-br from-purple-400/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity'></div>
                <div className='relative z-10'>
                  <div className='flex items-start justify-between mb-3'>
                    <h6 className='text-sm font-semibold text-gray-600 uppercase tracking-wide'>Total Balance</h6>
                    <div className='p-2 bg-purple-100 rounded-lg'>
                      <IoMdCard className='text-purple-600' size={20} />
                    </div>
                  </div>
                  <div>
                    <p className='text-4xl font-bold text-gray-900'>{formatCurrency(dashboardData?.totalBalance || 0)}</p>
                    <p className='text-xs text-gray-500 mt-2'>Your current net worth</p>
                  </div>
                </div>
              </div>

              {/* Total Income Card */}
              <div className='group relative bg-linear-to-br from-green-50 to-emerald-50 p-7 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-green-200 hover:border-green-400 animate-slide-in-up animate-delay-100'>
                <div className='absolute inset-0 bg-linear-to-br from-green-400/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity'></div>
                <div className='relative z-10'>
                  <div className='flex items-start justify-between mb-3'>
                    <h6 className='text-sm font-semibold text-gray-600 uppercase tracking-wide'>Total Income</h6>
                    <div className='p-2 bg-green-100 rounded-lg'>
                      <LuArrowUp className='text-green-600' size={20} />
                    </div>
                  </div>
                  <div>
                    <p className='text-4xl font-bold text-gray-900'>{formatCurrency(dashboardData?.totalIncome || 0)}</p>
                    <div className='flex items-center gap-2 mt-2'>
                      <span className='text-xs text-green-600 font-semibold bg-green-100 px-2 py-1 rounded'>
                        <LuTrendingUp className='inline mr-1' size={14} />+{incomeChange}%
                      </span>
                      <span className='text-xs text-gray-500'>vs last period</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Total Expense Card */}
              <div className='group relative bg-linear-to-br from-red-50 to-rose-50 p-7 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-red-200 hover:border-red-400 animate-slide-in-up animate-delay-200'>
                <div className='absolute inset-0 bg-linear-to-br from-red-400/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity'></div>
                <div className='relative z-10'>
                  <div className='flex items-start justify-between mb-3'>
                    <h6 className='text-sm font-semibold text-gray-600 uppercase tracking-wide'>Total Expense</h6>
                    <div className='p-2 bg-red-100 rounded-lg'>
                      <LuArrowDown className='text-red-600' size={20} />
                    </div>
                  </div>
                  <div>
                    <p className='text-4xl font-bold text-gray-900'>{formatCurrency(dashboardData?.totalExpense || 0)}</p>
                    <div className='flex items-center gap-2 mt-2'>
                      <span className='text-xs text-red-600 font-semibold bg-red-100 px-2 py-1 rounded'>
                        <LuTrendingDown className='inline mr-1' size={14} />{expenseChange}%
                      </span>
                      <span className='text-xs text-gray-500'>vs last period</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Savings Insights Card */}
        <div className='bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl p-8 mb-10 text-white shadow-lg'>
          <div className='flex items-center justify-between'>
            <div>
              <h3 className='text-sm font-semibold uppercase tracking-wide opacity-90 mb-2'>Savings Rate</h3>
              <p className='text-5xl font-bold'>{savingsRate}%</p>
              <p className='text-sm opacity-75 mt-2'>of your income is being saved</p>
            </div>
            <div className='flex items-center justify-center w-24 h-24 bg-white/20 rounded-full'>
              <MdCheckCircle size={60} />
            </div>
          </div>
        </div>

        {/* Main Content Grid - Responsive Layout */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10'>
          {/* Left Column - Transactions and Charts */}
          <div className='lg:col-span-2 space-y-6'>
            {/* Recent Transactions */}
            <RecentTransactions
              transactions={dashboardData?.recentTransactions}
              onSeeMore={() => navigate('/expense')}
            />

            {/* Last 30 Days Expenses Chart */}
            <Last30DaysExpenses
              data={dashboardData?.last30DaysExpenses?.transactions || []}
            />

            {/* Expense Breakdown */}
            <ExpenseTransactions
              transactions={dashboardData?.last30DaysExpenses?.transactions || []}
              onSeeMore={() => navigate('/expense')}
            />
          </div>

          {/* Right Column - Summary & Actions */}
          <div className='space-y-6'>
            {/* Finance Overview Pie Chart */}
            <FinanceOverview
              totalBalance={dashboardData?.totalBalance || 0}
              totalIncome={dashboardData?.totalIncome || 0}
              totalExpense={dashboardData?.totalExpense || 0}
            />

            {/* Premium Quick Actions Card */}
            <div className='card bg-white rounded-2xl shadow-lg p-8'>
              <h5 className='text-xl font-bold mb-1 text-gray-900'>Quick Actions</h5>
              <p className='text-sm text-gray-500 mb-6'>Log new transactions instantly</p>
              <div className='space-y-3'>
                <button
                  onClick={() => navigate('/expense')}
                  className='w-full bg-linear-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl flex items-center justify-center gap-2'
                >
                  <span>+</span>
                  Add Expense
                </button>
                <button
                  onClick={() => navigate('/income')}
                  className='w-full bg-linear-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl flex items-center justify-center gap-2'
                >
                  <span>+</span>
                  Add Income
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section - Income Overview */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8'>
          <RecentIncomeWithChart
            data={dashboardData?.last60DaysIncome?.transactions?.slice(0,4) || {}}
            totalIncome={dashboardData?.totalIncome || 0}
          />

          <RecentIncome
            transactions={dashboardData?.last60DaysIncome?.transactions  || []}
            onSeeMore={() => navigate('/income')}
          />
        </div>

        {/* Footer Info */}
        <div className='text-center text-gray-500 text-xs mt-12 pb-4'>
          <p>💡 Last updated: {new Date().toLocaleTimeString()} | Data refreshes automatically</p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Home;