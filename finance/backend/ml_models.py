import pandas as pd
import numpy as np
import joblib

from sklearn.cluster import KMeans
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import IsolationForest

# ==========================================
# Generate Synthetic Users
# ==========================================

def generate_training_data(n=5000):

    np.random.seed(42)

    income = np.random.randint(30000,150000,n)

    expense = income*np.random.uniform(0.35,0.95,n)

    savings = income-expense

    df = pd.DataFrame({

        "Income":income,

        "Expense":expense,

        "Savings":savings

    })

    return df

# ==========================================
# Train KMeans
# ==========================================

def train_kmeans():

    df = generate_training_data()

    model = KMeans(

        n_clusters=3,

        random_state=42,

        n_init=20

    )

    model.fit(df)

    joblib.dump(model,"models/kmeans.pkl")

    print("KMeans Saved")

# ==========================================
# Train Isolation Forest
# ==========================================

def train_isolation():

    amounts=np.random.randint(50,100000,5000)

    df=pd.DataFrame({

        "Amount":amounts

    })

    model=IsolationForest(

        contamination=0.02,

        random_state=42

    )

    model.fit(df)

    joblib.dump(model,"models/isolation.pkl")

    print("Isolation Saved")

# ==========================================
# Train Linear Regression
# ==========================================

def train_linear():

    month=np.arange(1,25)

    expense=40000+month*1800+np.random.randint(-3000,3000,24)

    df=pd.DataFrame({

        "Month":month,

        "Expense":expense

    })

    model=LinearRegression()

    model.fit(df[["Month"]],df["Expense"])

    joblib.dump(model,"models/linear.pkl")

    print("Linear Saved")

# ==========================================

if __name__=="__main__":

    train_kmeans()

    train_linear()

    train_isolation()

    print("All Models Saved")