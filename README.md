# 📊 SalesCognition - E-Commerce Sales Performance Dashboard

**Created by Michael Semera**

SalesCognition is a comprehensive e-commerce sales analytics platform that transforms raw sales data into actionable business insights. Features interactive dashboards, advanced KPI tracking, trend analysis, and automated insight generation.

---

## ✨ Features

- 📈 **Interactive Dashboard**: Real-time visualization of sales metrics
- 💰 **KPI Tracking**: Monitor sales, profit, orders, and customer metrics
- 📊 **Multiple Visualizations**: Area charts, bar charts, pie charts, and more
- 🔍 **Advanced Filtering**: Filter by region, category, segment, and time period
- 🎯 **Trend Analysis**: Monthly revenue trends and growth patterns
- 🏆 **Top Performers**: Identify best-selling products and regions
- 📤 **Data Export**: Export filtered data to CSV
- 🤖 **AI Insights**: Automated business recommendations
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile
- 🐍 **Python Analysis**: Complete data analysis with Pandas and visualization

---

## 🎯 Business Value

### Key Insights Provided

1. **Revenue Analysis**
   - Total sales and profit tracking
   - Month-over-month growth rates
   - Profit margin analysis
   - Average order value

2. **Customer Intelligence**
   - Unique customer count
   - Orders per customer ratio
   - Customer segment performance
   - Repeat purchase behavior

3. **Product Performance**
   - Top 10 best-selling products
   - Category-wise sales breakdown
   - Product profitability analysis
   - Inventory optimization insights

4. **Geographic Analysis**
   - Regional sales distribution
   - Performance by location
   - Market penetration insights
   - Expansion opportunities

5. **Strategic Recommendations**
   - Pricing optimization suggestions
   - Marketing focus areas
   - Inventory management tips
   - Customer retention strategies

---

## 🏗️ Tech Stack

### Front-End Dashboard
- **React 18** - Modern UI framework
- **Recharts** - Advanced charting library
- **Tailwind CSS** - Utility-first styling
- **Lucide Icons** - Beautiful icon set

### Data Analysis
- **Python 3.8+** - Programming language
- **Pandas** - Data manipulation and analysis
- **NumPy** - Numerical computations
- **Matplotlib** - Static visualizations
- **Seaborn** - Statistical data visualization

### Data Processing
- **CSV Export** - Data portability
- **JSON Reports** - Structured output
- **Date/Time Analysis** - Temporal patterns
- **Statistical Analysis** - Advanced metrics

---

## 📋 Prerequisites

### For Web Dashboard
- **Node.js** (v14 or higher)
- **npm** or **yarn**
- Modern web browser

### For Python Analysis
- **Python** (3.8 or higher)
- **pip** package manager
- Required Python libraries (see Installation)

---

## 🚀 Installation

### Option 1: Web Dashboard Only

```bash
# Clone repository
git clone https://github.com/yourusername/salescognition.git
cd salescognition

# Install dependencies
npm install

# Start development server
npm start
```

Application opens at `http://localhost:3000`

### Option 2: Python Analysis Setup

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install required packages
pip install pandas numpy matplotlib seaborn

# Run analysis
python salescognition_analysis.py
```

### Option 3: Complete Setup (Both)

```bash
# Clone repository
git clone https://github.com/yourusername/salescognition.git
cd salescognition

# Setup frontend
npm install

# Setup Python environment
python -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install pandas numpy matplotlib seaborn

# Run both
npm start  # In one terminal
python salescognition_analysis.py  # In another terminal
```

---

## 📦 Project Structure

```
salescognition/
│
├── src/
│   ├── components/
│   │   └── SalesCognition.jsx     # Main dashboard component
│   ├── App.js                      # Root component
│   ├── index.js                    # Entry point
│   └── index.css                   # Global styles
│
├── python/
│   ├── salescognition_analysis.py  # Python analysis script
│   └── requirements.txt            # Python dependencies
│
├── data/
│   ├── sample_sales_data.csv       # Sample dataset
│   └── data_dictionary.md          # Data field descriptions
│
├── outputs/
│   ├── salescognition_dashboard.png  # Generated visualizations
│   └── salescognition_report.json    # Analysis results
│
├── docs/
│   ├── USER_GUIDE.md               # User documentation
│   ├── API_REFERENCE.md            # Technical reference
│   └── INSIGHTS_SUMMARY.pdf        # One-page summary
│
├── package.json                    # Node.js dependencies
├── tailwind.config.js              # Tailwind configuration
├── README.md                       # This file
└── .gitignore                      # Git ignore rules
```

---

## 🎮 Usage Guide

### Web Dashboard

#### 1. Upload or Use Sample Data

The dashboard comes with built-in sample data. To use your own:

1. Click "Upload Data" (if implemented)
2. Select your CSV file
3. Dashboard automatically updates

#### 2. Apply Filters

Use the filter bar to narrow down your analysis:

- **Region**: East, West, Central, South
- **Category**: Technology, Furniture, Office Supplies
- **Segment**: Consumer, Corporate, Home Office
- **Time Range**: Last 30/90/180 days or All Time

Filters update all visualizations in real-time.

#### 3. Interpret KPI Cards

**Total Sales Card (Blue)**
- Shows cumulative sales revenue
- Average order value displayed below
- Indicates overall business performance

**Total Profit Card (Green)**
- Shows net profit generated
- Profit margin percentage displayed
- Key profitability indicator

**Total Orders Card (Purple)**
- Number of completed orders
- Customer count shown below
- Measures transaction volume

**Unique Customers Card (Orange)**
- Count of distinct customers
- Average orders per customer
- Indicates customer loyalty

#### 4. Analyze Charts

**Monthly Revenue Trends (Area Chart)**
- Blue area = Sales revenue
- Green area = Profit
- Hover for exact values
- Identifies seasonal patterns

**Category Performance (Bar Chart)**
- Compares categories side-by-side
- Blue bars = Sales
- Green bars = Profit
- Reveals top-performing categories

**Sales by Region (Pie Chart)**
- Geographic distribution
- Percentage breakdown
- Identifies strong markets

**Top 10 Products (List)**
- Ranked by total sales
- Shows units sold
- Prioritizes inventory needs

#### 5. Export Data

Click "Export Data (CSV)" to download:
- Filtered dataset
- All selected metrics
- Ready for Excel/Google Sheets

### Python Analysis Script

#### Running Complete Analysis

```bash
python salescognition_analysis.py
```

This generates:
1. Console output with all KPIs
2. `salescognition_dashboard.png` - 6-chart visualization
3. `salescognition_report.json` - Detailed JSON report

#### Using as a Library

```python
from salescognition_analysis import SalesCognitionAnalyzer

# Initialize
analyzer = SalesCognitionAnalyzer()

# Load data
analyzer.load_data('your_sales_data.csv')

# Clean and prepare
analyzer.clean_data()

# Calculate KPIs
kpis = analyzer.calculate_kpis()

# Generate insights
insights = analyzer.generate_insights()

# Create visualizations
analyzer.visualize_all(save=True)

# Export results
analyzer.export_report('my_report.json')
```

#### Custom Analysis Examples

**1. Analyze Specific Time Period**

```python
# Filter by date range
filtered_df = analyzer.df[
    (analyzer.df['Order Date'] >= '2024-01-01') &
    (analyzer.df['Order Date'] <= '2024-06-30')
]

# Analyze filtered data
analyzer.df = filtered_df
analyzer.calculate_kpis()
```

**2. Focus on Specific Category**

```python
# Analyze only Technology products
tech_df = analyzer.df[analyzer.df['Category'] == 'Technology']
analyzer.df = tech_df
category_analysis = analyzer.analyze_by_category()
```

**3. Compare Regions**

```python
# Get regional comparison
region_comparison = analyzer.df.groupby('Region').agg({
    'Sales': ['sum', 'mean'],
    'Profit': ['sum', 'mean'],
    'Order ID': 'count'
})
print(region_comparison)
```

---

## 📊 Data Format

### Required CSV Columns

| Column | Type | Description | Example |
|--------|------|-------------|---------|
| Order ID | String | Unique order identifier | ORD-1001 |
| Order Date | Date | Date of order | 2024-01-15 |
| Region | String | Geographic region | East |
| Category | String | Product category | Technology |
| Sub-Category | String | Product sub-category | Phones |
| Segment | String | Customer segment | Consumer |
| Customer ID | String | Unique customer identifier | CUST-001 |
| Quantity | Integer | Number of units | 5 |
| Sales | Float | Sales amount in dollars | 1299.99 |
| Profit | Float | Profit amount in dollars | 299.50 |
| Discount | Float | Discount rate (0-1) | 0.15 |

### Sample Data Format

```csv
Order ID,Order Date,Region,Category,Sub-Category,Segment,Customer ID,Quantity,Sales,Profit,Discount
ORD-1001,2024-01-15,East,Technology,Phones,Consumer,CUST-001,2,1299.99,299.50,0.10
ORD-1002,2024-01-16,West,Furniture,Chairs,Corporate,CUST-002,5,499.99,149.00,0.15
ORD-1003,2024-01-17,Central,Office Supplies,Binders,Home Office,CUST-003,10,49.99,15.00,0.05
```

### Data Sources

**Recommended Datasets:**
1. **Sample Superstore** (Kaggle) - https://www.kaggle.com/datasets/vivek468/superstore-dataset-final
2. **E-commerce Sales Data** (UCI) - https://archive.ics.uci.edu/ml/datasets/Online+Retail
3. **Your Own Data** - Export from your e-commerce platform

---

## 📈 KPIs Explained

### Revenue Metrics

**Total Sales**
- Sum of all sales transactions
- Primary revenue indicator
- Tracks business growth

**Average Order Value (AOV)**
- Total sales / Number of orders
- Measures transaction size
- Target: Increase over time

**Sales Growth Rate**
- Month-over-month change
- Indicates business momentum
- Formula: (Current - Previous) / Previous × 100

### Profitability Metrics

**Total Profit**
- Sum of all profit
- After costs and discounts
- Ultimate business goal

**Profit Margin**
- (Total Profit / Total Sales) × 100
- Efficiency indicator
- Industry benchmark: 15-20%

**Profit per Order**
- Average profit per transaction
- Profitability efficiency
- Target: Maximize without losing customers

### Customer Metrics

**Unique Customers**
- Count of distinct customers
- Market reach indicator
- Growth target metric

**Orders per Customer**
- Total orders / Unique customers
- Retention indicator
- Target: >2.0 (repeat purchases)

**Customer Lifetime Value (CLV)**
- AOV × Orders per customer × Profit margin
- Long-term value metric
- Guides acquisition spending

### Operational Metrics

**Total Orders**
- Number of transactions
- Volume indicator
- Capacity planning metric

**Total Quantity**
- Sum of all units sold
- Inventory turnover
- Demand indicator

**Average Discount**
- Mean discount rate
- Pricing strategy metric
- Target: Minimize while maintaining sales

---

## 🎨 Visualization Guide

### Chart Types and Their Purpose

**1. Area Chart (Monthly Trends)**
- **Purpose**: Show revenue and profit trends over time
- **Insights**: Seasonality, growth patterns, profit correlation
- **Action**: Identify peak months for inventory planning

**2. Bar Chart (Category Performance)**
- **Purpose**: Compare categories side-by-side
- **Insights**: Top and bottom performers, category balance
- **Action**: Allocate resources to profitable categories

**3. Pie Chart (Regional Distribution)**
- **Purpose**: Show market share by region
- **Insights**: Geographic concentration, expansion opportunities
- **Action**: Target underperforming regions

**4. Horizontal Bar (Top Products)**
- **Purpose**: Rank products by sales
- **Insights**: Best sellers, inventory priorities
- **Action**: Stock up on winners, phase out losers

**5. Grouped Bar (Segment Analysis)**
- **Purpose**: Compare segments across metrics
- **Insights**: Most valuable customer segments
- **Action**: Tailor marketing to top segments

---

## 💡 Business Insights Examples

### Scenario 1: High Sales, Low Profit

**Situation**: Total sales $500K, profit only $25K (5% margin)

**Analysis**:
- Profit margin below 15% target
- Excessive discounting detected (avg 25%)
- High-volume, low-margin products dominate

**Recommendations**:
1. Reduce discount frequency
2. Promote high-margin products
3. Implement minimum order values
4. Review supplier costs

### Scenario 2: Regional Imbalance

**Situation**: East region = 60% sales, South = 10%

**Analysis**:
- Heavy concentration in one region
- Untapped potential in South
- Risk from regional dependence

**Recommendations**:
1. Increase South region marketing
2. Analyze East's success factors
3. Adjust pricing for South market
4. Hire regional sales reps

### Scenario 3: Low Customer Retention

**Situation**: 1,000 orders from 900 customers (1.1 orders/customer)

**Analysis**:
- Minimal repeat purchases
- High customer acquisition cost
- Low loyalty

**Recommendations**:
1. Implement loyalty program
2. Follow-up email campaigns
3. Offer repeat purchase discounts
4. Improve customer service

### Scenario 4: Seasonal Fluctuations

**Situation**: Sales spike in Q4, drop 40% in Q1

**Analysis**:
- Strong seasonality pattern
- Cash flow challenges in slow months
- Inventory management issues

**Recommendations**:
1. Build off-season promotions
2. Diversify product mix
3. Offer pre-season discounts
4. Adjust staffing levels

---

## 🔧 Customization

### Adding New Metrics

**In React Dashboard:**

```javascript
// Add new KPI card
const newKPI = filtered.reduce((sum, item) => 
  sum + (item.sales * item.quantity), 0
);

// Display in component
<div className="kpi-card">
  <h3>Total Revenue</h3>
  <p>{formatCurrency(newKPI)}</p>
</div>
```

**In Python Script:**

```python
# Add custom metric to KPIs
self.kpis['custom_metric'] = (
    self.df['Sales'].sum() / self.df['Quantity'].sum()
)

# Add to analysis
def analyze_custom_metric(self):
    result = self.df.groupby('Category')['CustomField'].sum()
    return result
```

### Changing Visual Theme

**Update Tailwind colors:**

```javascript
// In component file
className="bg-gradient-to-br from-purple-900 via-pink-900 to-red-900"

// Or in tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        'brand-primary': '#your-color',
        'brand-secondary': '#your-color'
      }
    }
  }
}
```

### Adding New Chart

```javascript
import { ScatterChart, Scatter } from 'recharts';

<ResponsiveContainer width="100%" height={300}>
  <ScatterChart data={yourData}>
    <XAxis dataKey="x" />
    <YAxis dataKey="y" />
    <Scatter data={yourData} fill="#3b82f6" />
  </ScatterChart>
</ResponsiveContainer>
```

---

## 📤 Export Formats

### CSV Export (Web Dashboard)

**Contents:**
- All filtered records
- Selected date range
- Applied filter criteria
- All data columns

**Use Cases:**
- Further Excel analysis
- Import into other tools
- Share with stakeholders
- Create custom reports

### JSON Report (Python)

**Structure:**
```json
{
  "generated_at": "2025-11-01T10:30:00",
  "author": "Michael Semera",
  "tool": "SalesCognition",
  "data_summary": {
    "total_records": 1000,
    "date_range": {
      "start": "2024-01-01",
      "end": "2024-10-31"
    }
  },
  "kpis": {
    "total_sales": 500000,
    "total_profit": 75000,
    "profit_margin": 15.0
  },
  "top_categories": {...},
  "top_regions": {...}
}
```

### PNG Dashboard (Python)

**Features:**
- High resolution (300 DPI)
- 6 comprehensive charts
- Professional layout
- Print-ready format

**Use Cases:**
- Executive presentations
- Board meetings
- Client reports
- Documentation

---

## 🐛 Troubleshooting

### Issue: Dashboard Not Loading

**Symptoms**: Blank screen or loading spinner

**Solutions**:
```bash
# Clear cache
rm -rf node_modules
npm install

# Check console for errors
# Press F12 in browser > Console tab

# Verify Node version
node --version  # Should be 14+
```

### Issue: Charts Not Rendering

**Symptoms**: Empty chart areas

**Solutions**:
- Verify data format matches expected schema
- Check browser console for errors
- Ensure Recharts is installed: `npm install recharts`
- Clear browser cache

### Issue: Python Script Errors

**Symptoms**: Import errors or execution failures

**Solutions**:
```bash
# Verify Python version
python --version  # Should be 3.8+

# Reinstall dependencies
pip install --upgrade pandas numpy matplotlib seaborn

# Check for missing data
# Ensure CSV file exists and is properly formatted
```

### Issue: Filters Not Working

**Symptoms**: Filters don't update visualizations

**Solutions**:
- Refresh page
- Check filter values match data values exactly
- Verify React state is updating (check React DevTools)
- Ensure `useEffect` dependencies are correct

### Issue: Export Fails

**Symptoms**: Download doesn't start or file is corrupted

**Solutions**:
```javascript
// Check browser permissions
// Allow downloads from localhost

// Verify data format
console.log(JSON.stringify(data, null, 2));

// Test with smaller dataset
```

---

## 🚀 Deployment

### Deploy React Dashboard

**Vercel (Recommended):**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd your-project
vercel --prod
```

**Netlify:**
```bash
# Build project
npm run build

# Deploy via Netlify CLI
netlify deploy --prod --dir=build
```

**GitHub Pages:**
```bash
# Install gh-pages
npm install gh-pages --save-dev

# Add to package.json
"homepage": "https://yourusername.github.io/salescognition",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}

# Deploy
npm run deploy
```

### Python Script Deployment

**As Web API (Flask):**
```python
from flask import Flask, jsonify
from salescognition_analysis import SalesCognitionAnalyzer

app = Flask(__name__)

@app.route('/api/analyze')
def analyze():
    analyzer = SalesCognitionAnalyzer()
    analyzer.load_data()
    kpis = analyzer.calculate_kpis()
    return jsonify(kpis)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
```

**Docker Container:**
```dockerfile
FROM python:3.9-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["python", "salescognition_analysis.py"]
```

---

## 📚 Learning Resources

### Data Analysis
- **Pandas Documentation**: https://pandas.pydata.org/docs/
- **Data Visualization Best Practices**: Edward Tufte's books
- **Statistical Analysis**: Khan Academy Statistics

### Business Intelligence
- **KPI Design**: "Measure What Matters" by John Doerr
- **Dashboard Design**: Stephen Few's "Information Dashboard Design"
- **Data Storytelling**: Cole Nussbaumer Knaflic's books

### Technical Skills
- **React**: https://react.dev/
- **Recharts**: https://recharts.org/
- **Python Data Science**: https://www.datacamp.com/

---

## 🤝 Contributing

Contributions welcome! Here's how:

1. **Fork the repository**
2. **Create feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open Pull Request**

### Contribution Ideas
- Add new visualization types
- Implement machine learning predictions
- Create mobile app version
- Add database integration
- Build API endpoints
- Improve performance
- Add unit tests

---

## 📄 License

This project is licensed under the MIT License.

```
MIT License

Copyright (c) 2025 Michael Semera

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

---

## 👤 Author

**Michael Semera**

- 💼 LinkedIn: [Michael Semera](https://www.linkedin.com/in/michael-semera-586737295/)
- 🐙 GitHub: [@MichaelKS123](https://github.com/MichaelKS123)
- 📧 Email: michaelsemera15@gmail.com

---

## 🙏 Acknowledgments

- **Sample Superstore Dataset** - Tableau/Kaggle community
- **Recharts Library** - For excellent React charts
- **Pandas Team** - For powerful data analysis tools
- **Open Source Community** - For inspiration and support

---

## 🔮 Roadmap

### Version 1.1 (Q1 2026)
- [ ] Real-time data integration
- [ ] Database connection (PostgreSQL/MongoDB)
- [ ] User authentication
- [ ] Custom date range picker
- [ ] More chart types (scatter, heatmap)
- [ ] Mobile app (React Native)

### Version 1.2 (Q2 2026)
- [ ] Machine learning predictions
- [ ] Forecasting module
- [ ] Anomaly detection
- [ ] Custom report builder
- [ ] Email scheduling
- [ ] API documentation

### Version 2.0 (Q3 2026)
- [ ] Multi-tenant support
- [ ] Advanced analytics
- [ ] AI-powered insights
- [ ] Integration marketplace
- [ ] White-label options
- [ ] Enterprise features

---

**Made with 📊 by Michael Semera**

*Transform data into decisions, insights into action.*

---

**Version**: 1.0.0  
**Last Updated**: November 1, 2025  
**Status**: Production Ready ✅  
**License**: MIT