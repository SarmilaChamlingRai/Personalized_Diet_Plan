from flask_sqlalchemy import SQLAlchemy
from psycopg2 import connect

db = SQLAlchemy()

def DietPlan_db():
    try:
        conn = connect(
            host = "localhost",
            database = "DietPlan_db",
            user = "postgres",
            password = "test123",
            port = '5432'
        )

        print("PostgreSQL Connected Sucessfully to DietPlan_db")
        return conn
    
    except Exception as e:
        print("Database Connection Failed:", e)
        return None