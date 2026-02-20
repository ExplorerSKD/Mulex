"""
Database connection configuration for MySQL.
Uses SQLAlchemy ORM with PyMySQL driver.
"""
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

import os
from urllib.parse import quote_plus

# Database URL from environment (Vercel) or fallback to local MySQL
DATABASE_URL = os.environ.get("DATABASE_URL")

if not DATABASE_URL:
    # MySQL connection – local development fallback
    MYSQL_USER = "root"
    MYSQL_PASSWORD = ""
    MYSQL_HOST = "localhost"
    MYSQL_PORT = "3306"
    MYSQL_DB = "fraud_detection"
    DATABASE_URL = f"mysql+pymysql://{MYSQL_USER}:{quote_plus(MYSQL_PASSWORD)}@{MYSQL_HOST}:{MYSQL_PORT}/{MYSQL_DB}"

engine = create_engine(DATABASE_URL, echo=False, pool_pre_ping=True)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


def get_db():
    """FastAPI dependency – yields a DB session per request."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
