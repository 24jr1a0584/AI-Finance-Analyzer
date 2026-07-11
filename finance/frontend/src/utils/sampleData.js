export const mockAnalysisData = {
  summary: {
    income: 245600,
    expense: 178350,
    savings: 67250
  },
  salary: {
    income: 245600,
    expense: 178350,
    savings: 67250,
    expense_percent: 72.59,
    savings_percent: 27.41
  },
  health_score: 82,
  category_summary: [
    { category: "Food & Dining", expense: 50850, percentage: 28.5 },
    { category: "Shopping", expense: 33370, percentage: 18.7 },
    { category: "Transportation", expense: 27120, percentage: 15.2 },
    { category: "Bills & Utilities", expense: 22320, percentage: 12.5 },
    { category: "Entertainment", expense: 15860, percentage: 8.9 },
    { category: "Others", expense: 28830, percentage: 16.2 }
  ],
  top_merchants: [
    { merchant: "Amazon", expense: 18450, count: 5 },
    { merchant: "Flipkart", expense: 12600, count: 2 },
    { merchant: "Swiggy", expense: 8750, count: 8 },
    { merchant: "Zomato", expense: 7980, count: 6 },
    { merchant: "BigBasket", expense: 6430, count: 3 }
  ],
  monthly_trend: [
    { Month: "Jan", Amount: 32000 },
    { Month: "Feb", Amount: 45000 },
    { Month: "Mar", Amount: 58000 },
    { Month: "Apr", Amount: 49000 },
    { Month: "May", Amount: 76000 },
    { Month: "Jun", Amount: 52000 }
  ],
  prediction: {
    predicted_expense: 192450,
    change_percent: 7.9,
    is_increase: true
  },
  financial_profile: {
    financial_type: "Balanced Spender",
    explanation: "Your spending habits indicate that you are a Balanced Spender. You save approximately 27% of your monthly income while maintaining moderate expenses. Keep balancing your expenses and savings to reach your goals faster."
  },
  recommendations: [
    {
      type: "success",
      title: "AI Insight",
      text: "Great job! Your savings rate improved by 4.2% this month."
    },
    {
      type: "warning",
      title: "Savings Advice",
      text: "You spent 28.5% on Food & Dining. Try to keep it under 25%."
    },
    {
      type: "info",
      title: "Trend",
      text: "Consider increasing investments for better future returns."
    },
    {
      type: "purple",
      title: "Security",
      text: "No unusual transactions detected. Your account is safe."
    }
  ],
  anomalies: [],
  recent_transactions: [
    { date: "2026-07-10", merchant: "Amazon", category: "Shopping", amount: 14000, type: "Debit", status: "Success" },
    { date: "2026-07-09", merchant: "Swiggy", category: "Food & Dining", amount: 1200, type: "Debit", status: "Success" },
    { date: "2026-07-08", merchant: "Company Salary", category: "Salary", amount: 245600, type: "Credit", status: "Success" },
    { date: "2026-07-05", merchant: "Zomato", category: "Food & Dining", amount: 850, type: "Debit", status: "Success" },
    { date: "2026-07-03", merchant: "Netflix", category: "Entertainment", amount: 649, type: "Debit", status: "Success" },
    { date: "2026-07-01", merchant: "BigBasket", category: "Bills & Utilities", amount: 4200, type: "Debit", status: "Success" },
    { date: "2026-06-30", merchant: "Flipkart", category: "Shopping", amount: 8500, type: "Debit", status: "Success" },
    { date: "2026-06-28", merchant: "Uber", category: "Transportation", amount: 450, type: "Debit", status: "Success" }
  ],
  insights: [
    { label: "Highest Spending Category", value: "Shopping" },
    { label: "Largest Transaction", value: "₹14,000" },
    { label: "Most Frequent Merchant", value: "Swiggy (8 tx)" },
    { label: "Average Daily Spend", value: "₹5,945" }
  ]
};

export const generateSampleCSV = () => {
  const headers = "Date,Merchant,Category,Amount,Type,Status\n";
  const rows = [
    "2026-07-10,Amazon,Shopping,14000,Debit,Success",
    "2026-07-09,Swiggy,Food & Dining,1200,Debit,Success",
    "2026-07-08,Company Salary,Salary,245600,Credit,Success",
    "2026-07-05,Zomato,Food & Dining,850,Debit,Success",
    "2026-07-03,Netflix,Entertainment,649,Debit,Success",
    "2026-07-01,BigBasket,Bills & Utilities,4200,Debit,Success",
    "2026-06-30,Flipkart,Shopping,8500,Debit,Success",
    "2026-06-28,Uber,Transportation,450,Debit,Success",
    "2026-06-25,Airtel Broadband,Bills & Utilities,1199,Debit,Success",
    "2026-06-20,Zomato,Food & Dining,1200,Debit,Success",
    "2026-06-15,Swiggy,Food & Dining,950,Debit,Success",
    "2026-06-10,Amazon,Shopping,4500,Debit,Success",
    "2026-06-05,Udemy,Others,1200,Debit,Success",
    "2026-05-28,HDFC Bank Card Payment,Bills & Utilities,15000,Debit,Success"
  ];
  
  const csvContent = headers + rows.join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", "transactions_sample.csv");
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
