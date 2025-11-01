import React, { useState, useEffect } from 'react';
import { TrendingUp, DollarSign, ShoppingCart, Users, Package, MapPin, Calendar, Filter, Download, BarChart3 } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const SalesCognition = () => {
  const [salesData, setSalesData] = useState([]);
  const [filters, setFilters] = useState({
    region: 'all',
    category: 'all',
    segment: 'all',
    timeRange: 'all'
  });
  const [kpis, setKpis] = useState(null);

  useEffect(() => {
    generateSampleData();
  }, []);

  useEffect(() => {
    if (salesData.length > 0) {
      calculateKPIs();
    }
  }, [salesData, filters]);

  const generateSampleData = () => {
    const regions = ['East', 'West', 'Central', 'South'];
    const categories = ['Technology', 'Furniture', 'Office Supplies'];
    const segments = ['Consumer', 'Corporate', 'Home Office'];
    const products = {
      'Technology': ['Phones', 'Laptops', 'Tablets', 'Accessories'],
      'Furniture': ['Chairs', 'Tables', 'Bookcases', 'Furnishings'],
      'Office Supplies': ['Paper', 'Binders', 'Pens', 'Art']
    };

    const data = [];
    const startDate = new Date('2024-01-01');

    for (let i = 0; i < 500; i++) {
      const region = regions[Math.floor(Math.random() * regions.length)];
      const category = categories[Math.floor(Math.random() * categories.length)];
      const segment = segments[Math.floor(Math.random() * segments.length)];
      const product = products[category][Math.floor(Math.random() * products[category].length)];
      
      const date = new Date(startDate);
      date.setDate(date.getDate() + Math.floor(Math.random() * 300));
      
      const quantity = Math.floor(Math.random() * 10) + 1;
      const basePrice = category === 'Technology' ? Math.random() * 1000 + 200 :
                        category === 'Furniture' ? Math.random() * 500 + 100 :
                        Math.random() * 50 + 10;
      const sales = basePrice * quantity;
      const profit = sales * (Math.random() * 0.4 + 0.05);
      const discount = Math.random() * 0.3;

      data.push({
        id: 'ORD-' + (1000 + i),
        date: date.toISOString().split('T')[0],
        month: date.toLocaleString('default', { month: 'short' }),
        year: date.getFullYear(),
        region,
        category,
        segment,
        product,
        quantity,
        sales: parseFloat(sales.toFixed(2)),
        profit: parseFloat(profit.toFixed(2)),
        discount: parseFloat(discount.toFixed(2)),
        customer: 'Customer-' + (Math.floor(Math.random() * 100) + 1)
      });
    }

    setSalesData(data.sort((a, b) => new Date(a.date) - new Date(b.date)));
  };

  const getFilteredData = () => {
    return salesData.filter(item => {
      if (filters.region !== 'all' && item.region !== filters.region) return false;
      if (filters.category !== 'all' && item.category !== filters.category) return false;
      if (filters.segment !== 'all' && item.segment !== filters.segment) return false;
      if (filters.timeRange !== 'all') {
        const itemDate = new Date(item.date);
        const now = new Date();
        const daysAgo = (now - itemDate) / (1000 * 60 * 60 * 24);
        if (filters.timeRange === '30' && daysAgo > 30) return false;
        if (filters.timeRange === '90' && daysAgo > 90) return false;
        if (filters.timeRange === '180' && daysAgo > 180) return false;
      }
      return true;
    });
  };

  const calculateKPIs = () => {
    const filtered = getFilteredData();
    
    const totalSales = filtered.reduce((sum, item) => sum + item.sales, 0);
    const totalProfit = filtered.reduce((sum, item) => sum + item.profit, 0);
    const totalOrders = filtered.length;
    const uniqueCustomers = new Set(filtered.map(item => item.customer)).size;
    const avgOrderValue = totalSales / totalOrders;
    const profitMargin = (totalProfit / totalSales) * 100;

    const monthlyData = {};
    filtered.forEach(item => {
      const key = item.month + '-' + item.year;
      if (!monthlyData[key]) {
        monthlyData[key] = { month: item.month, sales: 0, profit: 0, orders: 0 };
      }
      monthlyData[key].sales += item.sales;
      monthlyData[key].profit += item.profit;
      monthlyData[key].orders += 1;
    });

    const categoryData = {};
    filtered.forEach(item => {
      if (!categoryData[item.category]) {
        categoryData[item.category] = { name: item.category, sales: 0, profit: 0, orders: 0 };
      }
      categoryData[item.category].sales += item.sales;
      categoryData[item.category].profit += item.profit;
      categoryData[item.category].orders += 1;
    });

    const regionData = {};
    filtered.forEach(item => {
      if (!regionData[item.region]) {
        regionData[item.region] = { name: item.region, sales: 0, profit: 0, orders: 0 };
      }
      regionData[item.region].sales += item.sales;
      regionData[item.region].profit += item.profit;
      regionData[item.region].orders += 1;
    });

    const productData = {};
    filtered.forEach(item => {
      if (!productData[item.product]) {
        productData[item.product] = { name: item.product, sales: 0, quantity: 0 };
      }
      productData[item.product].sales += item.sales;
      productData[item.product].quantity += item.quantity;
    });

    const segmentData = {};
    filtered.forEach(item => {
      if (!segmentData[item.segment]) {
        segmentData[item.segment] = { name: item.segment, value: 0 };
      }
      segmentData[item.segment].value += item.sales;
    });

    setKpis({
      totalSales,
      totalProfit,
      totalOrders,
      uniqueCustomers,
      avgOrderValue,
      profitMargin,
      monthlyTrends: Object.values(monthlyData),
      categoryPerformance: Object.values(categoryData).sort((a, b) => b.sales - a.sales),
      regionPerformance: Object.values(regionData).sort((a, b) => b.sales - a.sales),
      topProducts: Object.values(productData).sort((a, b) => b.sales - a.sales).slice(0, 10),
      segmentDistribution: Object.values(segmentData)
    });
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const formatNumber = (value) => {
    return new Intl.NumberFormat('en-US').format(value);
  };

  const exportData = () => {
    const filtered = getFilteredData();
    const csv = [
      ['Order ID', 'Date', 'Region', 'Category', 'Segment', 'Product', 'Quantity', 'Sales', 'Profit', 'Discount'],
      ...filtered.map(item => [
        item.id, item.date, item.region, item.category, item.segment, 
        item.product, item.quantity, item.sales, item.profit, item.discount
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'salescognition-export-' + Date.now() + '.csv';
    a.click();
  };

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  if (!kpis) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 flex items-center justify-center">
        <div className="text-white text-2xl">Loading SalesCognition...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 p-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <BarChart3 className="text-blue-400" size={48} />
            <h1 className="text-5xl font-bold text-white">SalesCognition</h1>
          </div>
          <p className="text-blue-200 text-lg">E-Commerce Sales Performance Analytics</p>
          <p className="text-blue-300 text-sm mt-1">by Michael Semera</p>
        </header>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-white/20">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="text-blue-300" size={20} />
            <h3 className="text-white font-semibold">Filters</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <select
              value={filters.region}
              onChange={(e) => setFilters({ ...filters, region: e.target.value })}
              className="bg-white/20 text-white px-4 py-2 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="all">All Regions</option>
              <option value="East">East</option>
              <option value="West">West</option>
              <option value="Central">Central</option>
              <option value="South">South</option>
            </select>

            <select
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value })}
              className="bg-white/20 text-white px-4 py-2 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="all">All Categories</option>
              <option value="Technology">Technology</option>
              <option value="Furniture">Furniture</option>
              <option value="Office Supplies">Office Supplies</option>
            </select>

            <select
              value={filters.segment}
              onChange={(e) => setFilters({ ...filters, segment: e.target.value })}
              className="bg-white/20 text-white px-4 py-2 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="all">All Segments</option>
              <option value="Consumer">Consumer</option>
              <option value="Corporate">Corporate</option>
              <option value="Home Office">Home Office</option>
            </select>

            <select
              value={filters.timeRange}
              onChange={(e) => setFilters({ ...filters, timeRange: e.target.value })}
              className="bg-white/20 text-white px-4 py-2 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="all">All Time</option>
              <option value="30">Last 30 Days</option>
              <option value="90">Last 90 Days</option>
              <option value="180">Last 180 Days</option>
            </select>
          </div>
          <button
            onClick={exportData}
            className="mt-4 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Download size={20} />
            Export Data (CSV)
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 text-white shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <DollarSign size={32} />
              <div className="text-right">
                <div className="text-3xl font-bold">{formatCurrency(kpis.totalSales)}</div>
                <div className="text-blue-100 text-sm">Total Sales</div>
              </div>
            </div>
            <div className="text-blue-100 text-xs">Avg: {formatCurrency(kpis.avgOrderValue)}/order</div>
          </div>

          <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl p-6 text-white shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <TrendingUp size={32} />
              <div className="text-right">
                <div className="text-3xl font-bold">{formatCurrency(kpis.totalProfit)}</div>
                <div className="text-green-100 text-sm">Total Profit</div>
              </div>
            </div>
            <div className="text-green-100 text-xs">Margin: {kpis.profitMargin.toFixed(2)}%</div>
          </div>

          <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl p-6 text-white shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <ShoppingCart size={32} />
              <div className="text-right">
                <div className="text-3xl font-bold">{formatNumber(kpis.totalOrders)}</div>
                <div className="text-purple-100 text-sm">Total Orders</div>
              </div>
            </div>
            <div className="text-purple-100 text-xs">From {kpis.uniqueCustomers} customers</div>
          </div>

          <div className="bg-gradient-to-br from-orange-600 to-orange-700 rounded-2xl p-6 text-white shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <Users size={32} />
              <div className="text-right">
                <div className="text-3xl font-bold">{formatNumber(kpis.uniqueCustomers)}</div>
                <div className="text-orange-100 text-sm">Unique Customers</div>
              </div>
            </div>
            <div className="text-orange-100 text-xs">Avg: {(kpis.totalOrders / kpis.uniqueCustomers).toFixed(1)} orders/customer</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <h3 className="text-white text-xl font-bold mb-4 flex items-center gap-2">
              <Calendar className="text-blue-400" />
              Monthly Revenue Trends
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={kpis.monthlyTrends}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                <XAxis dataKey="month" stroke="#fff" />
                <YAxis stroke="#fff" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                <Legend />
                <Area type="monotone" dataKey="sales" stroke="#3b82f6" fillOpacity={1} fill="url(#colorSales)" name="Sales" />
                <Area type="monotone" dataKey="profit" stroke="#10b981" fillOpacity={1} fill="url(#colorProfit)" name="Profit" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <h3 className="text-white text-xl font-bold mb-4 flex items-center gap-2">
              <Package className="text-green-400" />
              Category Performance
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={kpis.categoryPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                <XAxis dataKey="name" stroke="#fff" />
                <YAxis stroke="#fff" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                <Legend />
                <Bar dataKey="sales" fill="#3b82f6" name="Sales" />
                <Bar dataKey="profit" fill="#10b981" name="Profit" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <h3 className="text-white text-xl font-bold mb-4 flex items-center gap-2">
              <MapPin className="text-purple-400" />
              Sales by Region
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={kpis.regionPerformance}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => name + ': ' + (percent * 100).toFixed(0) + '%'}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="sales"
                >
                  {kpis.regionPerformance.map((entry, index) => (
                    <Cell key={'cell-' + index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <h3 className="text-white text-xl font-bold mb-4 flex items-center gap-2">
              <TrendingUp className="text-orange-400" />
              Top 10 Products
            </h3>
            <div className="space-y-3 max-h-[300px] overflow-y-auto">
              {kpis.topProducts.map((product, index) => (
                <div key={index} className="flex items-center justify-between bg-white/5 rounded-lg p-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <div className="text-white font-medium">{product.name}</div>
                      <div className="text-blue-200 text-sm">{product.quantity} units sold</div>
                    </div>
                  </div>
                  <div className="text-green-400 font-bold">{formatCurrency(product.sales)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesCognition;