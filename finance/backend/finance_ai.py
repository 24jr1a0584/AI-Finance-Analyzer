import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.cluster import KMeans
from sklearn.ensemble import IsolationForest
import joblib
import numpy as np
import time



# ==========================================
# LOAD TRAINED MODELS
# ==========================================

linear_model = joblib.load("models/linear.pkl")

kmeans_model = joblib.load("models/kmeans.pkl")

isolation_model = joblib.load("models/isolation.pkl")

# ==========================================
# BASIC SUMMARY
# ==========================================

def calculate_summary(df):

    income = df[df["Type"] == "Credit"]["Amount"].sum()

    expense = df[df["Type"] == "Debit"]["Amount"].sum()

    savings = income - expense

    return {
        "income": float(income),
        "expense": float(expense),
        "savings": float(savings)
    }


# ==========================================
# CATEGORY ANALYSIS
# ==========================================

def category_analysis(df):

    expense_df = df[df["Type"] == "Debit"]

    category = (
        expense_df
        .groupby("Category")["Amount"]
        .sum()
        .sort_values(ascending=False)
    )

    percentage = (
        category / category.sum() * 100
    ).round(2)

    result = []

    for cat in category.index:

        result.append({

            "category": cat,

            "expense": float(category[cat]),

            "percentage": float(percentage[cat])

        })

    return result


# ==========================================
# TOP MERCHANTS
# ==========================================

def merchant_analysis(df):

    expense_df = df[df["Type"] == "Debit"]

    merchants = (
        expense_df
        .groupby("Merchant")["Amount"]
        .sum()
        .sort_values(ascending=False)
        .head(10)
    )

    result = []

    for merchant in merchants.index:

        result.append({

            "merchant": merchant,

            "expense": float(merchants[merchant])

        })

    return result


# ==========================================
# MONTHLY TREND
# ==========================================

def monthly_trend(df):

    df["Date"] = pd.to_datetime(df["Date"])

    df["Month"] = df["Date"].dt.strftime("%b")

    expense_df = df[df["Type"] == "Debit"]

    trend = (
        expense_df
        .groupby("Month")["Amount"]
        .sum()
        .reset_index()
    )

    return trend.to_dict(orient="records")


# ==========================================
# SALARY UTILIZATION
# ==========================================

def salary_utilization(df):

    income = df[df["Type"] == "Credit"]["Amount"].sum()

    expense = df[df["Type"] == "Debit"]["Amount"].sum()

    savings = income - expense

    expense_percent = round((expense / income) * 100, 2)

    savings_percent = round((savings / income) * 100, 2)

    return {

        "income": float(income),

        "expense": float(expense),

        "savings": float(savings),

        "expense_percent": expense_percent,

        "savings_percent": savings_percent

    }

# ==========================================
# LINEAR REGRESSION PREDICTION
# ==========================================

def predict_next_month(df):

    df["Date"] = pd.to_datetime(df["Date"])

    expense_df = df[df["Type"] == "Debit"]

    monthly = (
        expense_df
        .groupby(expense_df["Date"].dt.to_period("M"))["Amount"]
        .sum()
        .reset_index()
    )

    monthly["Month_No"] = range(1, len(monthly) + 1)

    if len(monthly) < 2:
        return {
            "predicted_expense": None,
            "message": "Not enough monthly data"
        }

    next_month = pd.DataFrame({
        "Month": [len(monthly) + 1]
    })
    model = LinearRegression()
    model.fit(monthly[["Month_No"]], monthly["Amount"])
    prediction = model.predict([[len(monthly)+1]])[0]

    
    return {
        "predicted_expense": round(float(prediction), 2)
    }
# ==========================================
# USER CLASSIFICATION (K-MEANS)
# ==========================================

# ==========================================
# USER CLASSIFICATION
# ==========================================

def classify_user(df):

    income = df[df["Type"] == "Credit"]["Amount"].sum()
    expense = df[df["Type"] == "Debit"]["Amount"].sum()

    if income == 0:
        saving_percent = 0
    else:
        saving_percent = ((income - expense) / income) * 100

    if saving_percent >= 40:
        financial_type = "Saver"
    elif saving_percent >= 20:
        financial_type = "Balanced"
    else:
        financial_type = "High Spender"

    return {
        "saving_percent": round(saving_percent, 2),
        "financial_type": financial_type
    }

# ==========================================
# ANOMALY DETECTION
# ==========================================

# ==========================================
# ANOMALY DETECTION
# ==========================================

def detect_anomalies(df):

    expense_df = df[df["Type"] == "Debit"]

    mean = expense_df["Amount"].mean()

    std = expense_df["Amount"].std()

    threshold = mean + 3 * std

    anomalies = expense_df[expense_df["Amount"] > threshold]

    result = []

    for _, row in anomalies.iterrows():

        result.append({
            "date": str(row["Date"]),
            "merchant": row["Merchant"],
            "category": row["Category"],
            "amount": float(row["Amount"])
        })

    return result




# ==========================================
# AI RECOMMENDATION ENGINE
# ==========================================

def generate_recommendations(result):

    recommendations = []

    summary = result["summary"]
    salary = result["salary"]
    categories = result["category_summary"]
    prediction = result.get("prediction", {"predicted_expense": None})
    profile = result.get("financial_profile", {"financial_type": "Unknown"})
    anomalies = result.get("anomalies", [])
    # Salary utilization
    recommendations.append(
        f"You have spent {salary['expense_percent']}% of your income."
    )

    # Highest spending category
    if len(categories) > 0:
        top = categories[0]
        recommendations.append(
            f"You spent ₹{top['expense']:.2f} on {top['category']} ({top['percentage']}% of total expenses)."
        )

    # Prediction
    if prediction["predicted_expense"] is not None:
        recommendations.append(
            f"Predicted next month's expense: ₹{prediction['predicted_expense']:.2f}"
        )

    # Financial profile
    recommendations.append(
        f"Your financial profile is '{profile['financial_type']}'."
    )

    # Anomalies
    if len(anomalies) > 0:
        recommendations.append(
            f"{len(anomalies)} unusual transactions were detected."
        )
    else:
        recommendations.append(
            "No unusual transactions were detected."
        )

    return recommendations





# ==========================================
# FINANCIAL HEALTH SCORE
# ==========================================

def calculate_health_score(result):

    score = 100

    expense_percent = result["salary"]["expense_percent"]

    if expense_percent > 90:
        score -= 35
    elif expense_percent > 80:
        score -= 25
    elif expense_percent > 70:
        score -= 15

    anomaly_count = len(result["anomalies"])

    score -= anomaly_count * 2

    if score < 0:
        score = 0

    return score
# ==========================================
# COMPLETE ANALYSIS
# ==========================================

# ==========================================
# COMPLETE ANALYSIS
# ==========================================

def analyze_transactions(df):
    start = time.time()

    result = {}

    # ==========================
    # Financial Summary
    # ==========================
    result["summary"] = calculate_summary(df)
    print("Summary:", time.time() - start)

    # ==========================
    # Category Analysis
    # ==========================
    result["category_summary"] = category_analysis(df)
    print("Category:", time.time() - start)

    # ==========================
    # Merchant Analysis
    # ==========================
    result["top_merchants"] = merchant_analysis(df)
    print("Merchant:", time.time() - start)

    # ==========================
    # Monthly Trend
    # ==========================
    result["monthly_trend"] = monthly_trend(df)
    print("Trend:", time.time() - start)

    # ==========================
    # Salary Utilization
    # ==========================
    result["salary"] = salary_utilization(df)
    print("Salary:", time.time() - start)

    # ==========================
    # Expense Prediction
    # ==========================
    result["prediction"] = predict_next_month(df)
    print("Prediction:", time.time() - start)

    # ==========================
    # Financial Profile
    # ==========================
    result["financial_profile"] = classify_user(df)
    print("KMeans:", time.time() - start)

    # ==========================
    # Anomaly Detection
    # ==========================
    result["anomalies"] = detect_anomalies(df)
    print("Anomaly:", time.time() - start)

    # ==========================
    # Health Score
    # ==========================
    result["health_score"] = calculate_health_score(result)

    # ==========================
    # AI Recommendations
    # ==========================
    result["recommendations"] = generate_recommendations(result)

    # ==========================
    # Recent Transactions
    # ==========================
    result["recent_transactions"] = (
        df.tail(10)
        .rename(columns={
            "Date": "date",
            "Merchant": "merchant",
            "Category": "category",
            "Amount": "amount",
            "Type": "type"
        })
        .to_dict(orient="records")
    )

    # Add Status
    for tx in result["recent_transactions"]:
        tx["status"] = "Completed"

    # ==========================
    # Dashboard Insights
    # ==========================
    result["insights"] = [
        {
            "label": "Financial Type",
            "value": result["financial_profile"]["financial_type"]
        },
        {
            "label": "Health Score",
            "value": str(result["health_score"])
        },
        {
            "label": "Prediction",
            "value": "₹" + str(result["prediction"]["predicted_expense"])
        }
    ]

    print("Total:", time.time() - start)

    return result