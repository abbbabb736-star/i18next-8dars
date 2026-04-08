import React, { useState, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import '../styles/Analytics.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const ANALYTICS_URL = 'https://oase571982150d9.free.beeceptor.com/analytics';

export default function Analytics() {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const response = await fetch(ANALYTICS_URL);
      if (!response.ok) throw new Error('Analytics ma\'lumoti olishda xato');
      const data = await response.json();

      const categoryDistribution = data.categoryDistribution || [];
      const monthlyAveragePrice = data.monthlyAveragePrice || [];

      const categoryBreakdown = categoryDistribution.map(item => {
        const category = item.category || item.name || "Noma'lum";
        const count = item.productCount || item.productCount || item.count || 0;
        return {
          category,
          sales: count,
          stock: count,
          percentage: 0,
          revenue: item.revenue || 0,
        };
      });

      const totalProducts = categoryBreakdown.reduce((sum, item) => sum + item.sales, 0);
      const totalSales = totalProducts;
      const avgOrderValue = monthlyAveragePrice.length
        ? monthlyAveragePrice.reduce((sum, item) => sum + (item.average || 0), 0) / monthlyAveragePrice.length
        : 0;

      const totalCount = categoryBreakdown.reduce((sum, item) => sum + item.sales, 0);
      const categoriesWithPercent = categoryBreakdown.map(item => ({
        ...item,
        percentage: totalCount > 0 ? Math.round((item.sales / totalCount) * 100) : 0,
      }));

      const analytics = {
        totalProducts,
        totalRevenue: data.totalRevenue ?? 0,
        totalSales,
        avgOrderValue,
        topCategory: categoriesWithPercent[0]?.category || 'N/A',
        monthlyTrend: monthlyAveragePrice.map(item => ({
          month: item.month || 'N/A',
          sales: item.average || 0,
        })),
        categoryBreakdown: categoriesWithPercent,
        recentProducts: categoryDistribution.slice(0, 5).map((item, idx) => ({
          id: idx + 1,
          name: item.category || item.name || `Kategoriya ${idx + 1}`,
          price: item.average || 0,
          stock: item.productCount || item.count || 0,
          rating: 0,
        })),
      };

      setAnalyticsData(analytics);
    } catch (err) {
      console.log('API xatosi:', err);
      setAnalyticsData(null);
    } finally {
      setLoading(false);
    }
  };

  const generateTrend = () => {
    const months = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun'];
    return months.map((month, idx) => ({
      month,
      sales: Math.floor(Math.random() * 100) + 30,
      revenue: Math.floor(Math.random() * 5000) + 1000
    }));
  };

  if (loading) return <div className="analytics"><p>Yuklanmoqda...</p></div>;
  if (!analyticsData) return <div className="analytics"><p>Ma\'lumot topilmadi</p></div>;

  // Chart 1: Line Chart - Monthly Trend
  const lineChartData = {
    labels: analyticsData.monthlyTrend?.map(m => m.month) || [],
    datasets: [
      {
        label: 'Oylik Savdo',
        data: analyticsData.monthlyTrend?.map(m => m.sales) || [],
        borderColor: '#667eea',
        backgroundColor: 'rgba(102, 126, 234, 0.1)',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#667eea',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 5,
      }
    ]
  };

  // Chart 2: Bar Chart - Category Sales
  const barChartData = {
    labels: analyticsData.categoryBreakdown?.map(c => c.category) || [],
    datasets: [
      {
        label: 'Kategoriyalar bo\'yicha Sotish',
        data: analyticsData.categoryBreakdown?.map(c => c.sales) || [],
        backgroundColor: [
          'rgba(102, 126, 234, 0.8)',
          'rgba(118, 75, 162, 0.8)',
          'rgba(76, 175, 80, 0.8)',
          'rgba(255, 193, 7, 0.8)',
          'rgba(244, 67, 54, 0.8)',
        ],
        borderColor: [
          '#667eea',
          '#764ba2',
          '#4caf50',
          '#ffc107',
          '#f44336',
        ],
        borderWidth: 1,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          boxWidth: 12,
          padding: 15,
          font: {
            size: 12,
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.8)',
        titleFont: { size: 13 },
        bodyFont: { size: 12 },
        padding: 12,
        cornerRadius: 6
      }
    },
  };

  return (
    <div className="analytics">
      <h2>📊 Tahlillar Dashboard</h2>

      <div className="kpi-grid">
        <div className="kpi-card">
          <h3>📦 Jami Mahsulotlar</h3>
          <p className="kpi-value">{analyticsData.totalProducts}</p>
        </div>

        <div className="kpi-card">
          <h3>💵 Jami Daromad</h3>
          <p className="kpi-value">${(analyticsData.totalRevenue / 1000).toFixed(0)}K</p>
        </div>

        <div className="kpi-card">
          <h3>🛍️ Jami Sotishlar</h3>
          <p className="kpi-value">{analyticsData.totalSales}</p>
        </div>

        <div className="kpi-card">
          <h3>💰 O'rtacha Narx</h3>
          <p className="kpi-value">${analyticsData.avgOrderValue.toFixed(0)}</p>
        </div>
      </div>

      <div className="charts-grid">
        {/* Chart 1: Line Chart */}
        <div className="chart-container">
          <h3>📈 Oylik Savdo Trendelari</h3>
          <Line data={lineChartData} options={chartOptions} />
        </div>

        {/* Chart 2: Bar Chart */}
        <div className="chart-container">
          <h3>📊 Kategoriyalar bo'yicha Sotish</h3>
          <Bar data={barChartData} options={chartOptions} />
        </div>
      </div>

      <div className="recent-orders-section">
        <h3>📋 Yuqori Reached Mahsulotlar</h3>
        <table className="orders-table">
          <thead>
            <tr>
              <th>Mahsulot Nomi</th>
              <th>Narx</th>
              <th>Ombor</th>
              <th>Reyting</th>
            </tr>
          </thead>
          <tbody>
            {analyticsData.recentProducts?.map((product, idx) => (
              <tr key={idx}>
                <td>{product.name}</td>
                <td>${product.price}</td>
                <td>{product.stock}</td>
                <td>⭐ {product.rating}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button className="refresh-btn" onClick={fetchAnalytics}>🔄 Yangilash</button>
    </div>
  );
}
