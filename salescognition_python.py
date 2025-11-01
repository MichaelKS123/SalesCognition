# salescognition_analysis.py
# E-Commerce Sales Performance Analysis
# Created by Michael Semera

import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from datetime import datetime, timedelta
import json
import warnings
warnings.filterwarnings('ignore')

class SalesCognitionAnalyzer:
    """
    Comprehensive sales analysis tool for e-commerce data
    Analyzes sales, profit, customer behavior, and trends
    """
    
    def __init__(self, data_path=None):
        """Initialize analyzer with optional data path"""
        self.data_path = data_path
        self.df = None
        self.kpis = {}
        
        # Set visualization style
        sns.set_style("whitegrid")
        plt.rcParams['figure.figsize'] = (12, 6)
        
    def load_data(self, data_path=None):
        """Load sales data from CSV file"""
        path = data_path or self.data_path
        
        if path:
            print(f"Loading data from {path}...")
            self.df = pd.read_csv(path)
        else:
            print("Generating sample data...")
            self.df = self.generate_sample_data()
        
        print(f"Loaded {len(self.df)} records")
        return self.df
    
    def generate_sample_data(self, n_records=1000):
        """Generate realistic sample e-commerce data"""
        np.random.seed(42)
        
        # Configuration
        regions = ['East', 'West', 'Central', 'South']
        categories = ['Technology', 'Furniture', 'Office Supplies']
        segments = ['Consumer', 'Corporate', 'Home Office']
        
        products = {
            'Technology': ['Phones', 'Laptops', 'Tablets', 'Accessories', 'Monitors'],
            'Furniture': ['Chairs', 'Tables', 'Bookcases', 'Furnishings', 'Desks'],
            'Office Supplies': ['Paper', 'Binders', 'Pens', 'Art', 'Storage']
        }
        
        # Generate data
        data = []
        start_date = datetime(2024, 1, 1)
        
        for i in range(n_records):
            region = np.random.choice(regions)
            category = np.random.choice(categories)
            segment = np.random.choice(segments)
            product = np.random.choice(products[category])
            
            # Generate date
            days_offset = np.random.randint(0, 300)
            order_date = start_date + timedelta(days=days_offset)
            
            # Generate sales metrics
            quantity = np.random.randint(1, 11)
            
            # Base prices by category
            if category == 'Technology':
                base_price = np.random.uniform(200, 1200)
            elif category == 'Furniture':
                base_price = np.random.uniform(100, 600)
            else:
                base_price = np.random.uniform(10, 100)
            
            sales = base_price * quantity
            discount = np.random.uniform(0, 0.3)
            cost_ratio = np.random.uniform(0.5, 0.7)
            profit = sales * (1 - discount) * (1 - cost_ratio)
            
            data.append({
                'Order ID': f'ORD-{1000 + i}',
                'Order Date': order_date.strftime('%Y-%m-%d'),
                'Ship Date': (order_date + timedelta(days=np.random.randint(1, 7))).strftime('%Y-%m-%d'),
                'Region': region,
                'Category': category,
                'Sub-Category': product,
                'Segment': segment,
                'Customer ID': f'CUST-{np.random.randint(1, 200)}',
                'Quantity': quantity,
                'Sales': round(sales, 2),
                'Profit': round(profit, 2),
                'Discount': round(discount, 2)
            })
        
        df = pd.DataFrame(data)
        
        # Convert date columns
        df['Order Date'] = pd.to_datetime(df['Order Date'])
        df['Ship Date'] = pd.to_datetime(df['Ship Date'])
        
        return df
    
    def clean_data(self):
        """Clean and prepare data for analysis"""
        print("\nCleaning data...")
        
        # Remove duplicates
        initial_count = len(self.df)
        self.df = self.df.drop_duplicates()
        print(f"Removed {initial_count - len(self.df)} duplicates")
        
        # Handle missing values
        missing = self.df.isnull().sum()
        if missing.sum() > 0:
            print(f"Found {missing.sum()} missing values")
            self.df = self.df.fillna(0)
        
        # Ensure correct data types
        self.df['Order Date'] = pd.to_datetime(self.df['Order Date'])
        self.df['Sales'] = pd.to_numeric(self.df['Sales'])
        self.df['Profit'] = pd.to_numeric(self.df['Profit'])
        
        # Add derived columns
        self.df['Month'] = self.df['Order Date'].dt.to_period('M')
        self.df['Year'] = self.df['Order Date'].dt.year
        self.df['Quarter'] = self.df['Order Date'].dt.quarter
        self.df['Day of Week'] = self.df['Order Date'].dt.day_name()
        self.df['Profit Margin'] = (self.df['Profit'] / self.df['Sales'] * 100).round(2)
        
        print("Data cleaning complete!")
        return self.df
    
    def calculate_kpis(self):
        """Calculate key performance indicators"""
        print("\nCalculating KPIs...")
        
        self.kpis = {
            # Basic metrics
            'total_sales': self.df['Sales'].sum(),
            'total_profit': self.df['Profit'].sum(),
            'total_orders': len(self.df),
            'total_quantity': self.df['Quantity'].sum(),
            
            # Customer metrics
            'unique_customers': self.df['Customer ID'].nunique(),
            'avg_order_value': self.df['Sales'].mean(),
            'avg_profit_per_order': self.df['Profit'].mean(),
            
            # Performance metrics
            'profit_margin': (self.df['Profit'].sum() / self.df['Sales'].sum() * 100),
            'avg_discount': self.df['Discount'].mean() * 100,
            
            # Growth metrics
            'orders_per_customer': len(self.df) / self.df['Customer ID'].nunique()
        }
        
        # Print KPIs
        print("\n" + "="*50)
        print("KEY PERFORMANCE INDICATORS")
        print("="*50)
        print(f"Total Sales:          ${self.kpis['total_sales']:,.2f}")
        print(f"Total Profit:         ${self.kpis['total_profit']:,.2f}")
        print(f"Profit Margin:        {self.kpis['profit_margin']:.2f}%")
        print(f"Total Orders:         {self.kpis['total_orders']:,}")
        print(f"Unique Customers:     {self.kpis['unique_customers']:,}")
        print(f"Avg Order Value:      ${self.kpis['avg_order_value']:,.2f}")
        print(f"Orders per Customer:  {self.kpis['orders_per_customer']:.2f}")
        print("="*50)
        
        return self.kpis
    
    def analyze_trends(self):
        """Analyze monthly and quarterly trends"""
        print("\nAnalyzing trends...")
        
        # Monthly trends
        monthly = self.df.groupby('Month').agg({
            'Sales': 'sum',
            'Profit': 'sum',
            'Order ID': 'count'
        }).rename(columns={'Order ID': 'Orders'})
        
        monthly['Sales Growth %'] = monthly['Sales'].pct_change() * 100
        monthly['Profit Growth %'] = monthly['Profit'].pct_change() * 100
        
        print("\nMonthly Performance:")
        print(monthly.tail(6))
        
        return monthly
    
    def analyze_by_category(self):
        """Analyze performance by product category"""
        print("\nAnalyzing by category...")
        
        category_analysis = self.df.groupby('Category').agg({
            'Sales': 'sum',
            'Profit': 'sum',
            'Order ID': 'count',
            'Quantity': 'sum'
        }).rename(columns={'Order ID': 'Orders'})
        
        category_analysis['Profit Margin %'] = (
            category_analysis['Profit'] / category_analysis['Sales'] * 100
        ).round(2)
        
        category_analysis = category_analysis.sort_values('Sales', ascending=False)
        
        print("\nCategory Performance:")
        print(category_analysis)
        
        return category_analysis
    
    def analyze_by_region(self):
        """Analyze performance by geographic region"""
        print("\nAnalyzing by region...")
        
        region_analysis = self.df.groupby('Region').agg({
            'Sales': 'sum',
            'Profit': 'sum',
            'Order ID': 'count'
        }).rename(columns={'Order ID': 'Orders'})
        
        region_analysis['Avg Order Value'] = (
            region_analysis['Sales'] / region_analysis['Orders']
        ).round(2)
        
        region_analysis = region_analysis.sort_values('Sales', ascending=False)
        
        print("\nRegional Performance:")
        print(region_analysis)
        
        return region_analysis
    
    def top_products(self, n=10):
        """Identify top performing products"""
        print(f"\nTop {n} products by sales...")
        
        products = self.df.groupby('Sub-Category').agg({
            'Sales': 'sum',
            'Profit': 'sum',
            'Quantity': 'sum'
        }).sort_values('Sales', ascending=False).head(n)
        
        print(products)
        return products
    
    def customer_segmentation(self):
        """Analyze customer segments"""
        print("\nAnalyzing customer segments...")
        
        segment_analysis = self.df.groupby('Segment').agg({
            'Sales': 'sum',
            'Profit': 'sum',
            'Order ID': 'count',
            'Customer ID': 'nunique'
        }).rename(columns={'Order ID': 'Orders', 'Customer ID': 'Customers'})
        
        segment_analysis['Avg Sales per Customer'] = (
            segment_analysis['Sales'] / segment_analysis['Customers']
        ).round(2)
        
        print("\nSegment Performance:")
        print(segment_analysis)
        
        return segment_analysis
    
    def visualize_all(self, save=True):
        """Create comprehensive visualizations"""
        print("\nGenerating visualizations...")
        
        fig = plt.figure(figsize=(20, 12))
        
        # 1. Monthly Sales Trend
        ax1 = plt.subplot(2, 3, 1)
        monthly_sales = self.df.groupby('Month')['Sales'].sum()
        monthly_sales.plot(kind='line', ax=ax1, marker='o', color='#3b82f6', linewidth=2)
        ax1.set_title('Monthly Sales Trend', fontsize=14, fontweight='bold')
        ax1.set_xlabel('Month')
        ax1.set_ylabel('Sales ($)')
        ax1.grid(True, alpha=0.3)
        
        # 2. Category Performance
        ax2 = plt.subplot(2, 3, 2)
        category_sales = self.df.groupby('Category')['Sales'].sum().sort_values()
        category_sales.plot(kind='barh', ax=ax2, color=['#3b82f6', '#10b981', '#f59e0b'])
        ax2.set_title('Sales by Category', fontsize=14, fontweight='bold')
        ax2.set_xlabel('Sales ($)')
        
        # 3. Regional Distribution
        ax3 = plt.subplot(2, 3, 3)
        region_sales = self.df.groupby('Region')['Sales'].sum()
        colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444']
        ax3.pie(region_sales, labels=region_sales.index, autopct='%1.1f%%',
                colors=colors, startangle=90)
        ax3.set_title('Sales Distribution by Region', fontsize=14, fontweight='bold')
        
        # 4. Profit Margin by Category
        ax4 = plt.subplot(2, 3, 4)
        category_margin = self.df.groupby('Category').apply(
            lambda x: (x['Profit'].sum() / x['Sales'].sum() * 100)
        )
        category_margin.plot(kind='bar', ax=ax4, color='#10b981')
        ax4.set_title('Profit Margin by Category', fontsize=14, fontweight='bold')
        ax4.set_ylabel('Profit Margin (%)')
        ax4.set_xticklabels(ax4.get_xticklabels(), rotation=45)
        
        # 5. Top 10 Products
        ax5 = plt.subplot(2, 3, 5)
        top10 = self.df.groupby('Sub-Category')['Sales'].sum().nlargest(10)
        top10.plot(kind='barh', ax=ax5, color='#8b5cf6')
        ax5.set_title('Top 10 Products by Sales', fontsize=14, fontweight='bold')
        ax5.set_xlabel('Sales ($)')
        
        # 6. Segment Analysis
        ax6 = plt.subplot(2, 3, 6)
        segment_data = self.df.groupby('Segment').agg({
            'Sales': 'sum',
            'Profit': 'sum'
        })
        segment_data.plot(kind='bar', ax=ax6, color=['#3b82f6', '#10b981'])
        ax6.set_title('Sales & Profit by Customer Segment', fontsize=14, fontweight='bold')
        ax6.set_xticklabels(ax6.get_xticklabels(), rotation=45)
        ax6.legend(['Sales', 'Profit'])
        
        plt.tight_layout()
        
        if save:
            plt.savefig('salescognition_dashboard.png', dpi=300, bbox_inches='tight')
            print("Dashboard saved as 'salescognition_dashboard.png'")
        
        plt.show()
    
    def generate_insights(self):
        """Generate actionable business insights"""
        print("\n" + "="*60)
        print("BUSINESS INSIGHTS & RECOMMENDATIONS")
        print("="*60)
        
        insights = []
        
        # 1. Best performing category
        category_sales = self.df.groupby('Category')['Sales'].sum()
        best_category = category_sales.idxmax()
        best_category_pct = (category_sales.max() / category_sales.sum() * 100)
        insights.append(f"1. {best_category} is the top category, generating "
                       f"{best_category_pct:.1f}% of total sales")
        
        # 2. Best region
        region_sales = self.df.groupby('Region')['Sales'].sum()
        best_region = region_sales.idxmax()
        insights.append(f"2. {best_region} region leads with "
                       f"${region_sales.max():,.0f} in sales")
        
        # 3. Profit margin analysis
        avg_margin = self.kpis['profit_margin']
        if avg_margin < 15:
            insights.append(f"3. ⚠️ Profit margin ({avg_margin:.1f}%) is below "
                          f"industry average - review pricing strategy")
        else:
            insights.append(f"3. ✓ Healthy profit margin of {avg_margin:.1f}%")
        
        # 4. Customer behavior
        orders_per_customer = self.kpis['orders_per_customer']
        if orders_per_customer < 2:
            insights.append(f"4. 💡 Low repeat purchase rate ({orders_per_customer:.2f}) - "
                          f"implement loyalty program")
        else:
            insights.append(f"4. ✓ Good customer retention with "
                          f"{orders_per_customer:.2f} orders per customer")
        
        # 5. Top performing product
        top_product = self.df.groupby('Sub-Category')['Sales'].sum().idxmax()
        insights.append(f"5. 🏆 Best selling product: {top_product} - "
                       f"increase inventory and marketing")
        
        # 6. Discount impact
        avg_discount = self.kpis['avg_discount']
        if avg_discount > 20:
            insights.append(f"6. ⚠️ High average discount ({avg_discount:.1f}%) - "
                          f"may be eroding profits")
        
        # Print insights
        for insight in insights:
            print(f"\n{insight}")
        
        print("\n" + "="*60)
        print("RECOMMENDATIONS:")
        print("="*60)
        print("""
1. Focus marketing budget on top-performing categories and regions
2. Optimize inventory levels for best-selling products
3. Develop customer retention strategies to increase repeat purchases
4. Review pricing and discount strategies to improve profit margins
5. Analyze seasonal trends for better demand forecasting
6. Implement cross-selling for related product categories
        """)
        
        return insights
    
    def export_report(self, filename='salescognition_report.json'):
        """Export analysis results to JSON"""
        report = {
            'generated_at': datetime.now().isoformat(),
            'author': 'Michael Semera',
            'tool': 'SalesCognition',
            'data_summary': {
                'total_records': len(self.df),
                'date_range': {
                    'start': str(self.df['Order Date'].min()),
                    'end': str(self.df['Order Date'].max())
                }
            },
            'kpis': self.kpis,
            'top_categories': self.df.groupby('Category')['Sales'].sum().to_dict(),
            'top_regions': self.df.groupby('Region')['Sales'].sum().to_dict(),
            'top_products': self.df.groupby('Sub-Category')['Sales'].sum().nlargest(10).to_dict()
        }
        
        with open(filename, 'w') as f:
            json.dump(report, f, indent=2)
        
        print(f"\nReport exported to {filename}")


def main():
    """Main execution function"""
    print("="*60)
    print("SalesCognition - E-Commerce Sales Performance Analysis")
    print("Created by Michael Semera")
    print("="*60)
    
    # Initialize analyzer
    analyzer = SalesCognitionAnalyzer()
    
    # Load and clean data
    analyzer.load_data()
    analyzer.clean_data()
    
    # Perform analysis
    analyzer.calculate_kpis()
    analyzer.analyze_trends()
    analyzer.analyze_by_category()
    analyzer.analyze_by_region()
    analyzer.top_products()
    analyzer.customer_segmentation()
    
    # Generate insights
    analyzer.generate_insights()
    
    # Create visualizations
    analyzer.visualize_all(save=True)
    
    # Export report
    analyzer.export_report()
    
    print("\n✓ Analysis complete!")
    print("Check 'salescognition_dashboard.png' for visualizations")
    print("Check 'salescognition_report.json' for detailed results")


if __name__ == "__main__":
    main()