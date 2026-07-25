from sqlalchemy.orm import declarative_base
from sqlalchemy import Column, Integer, String, Text, TIMESTAMP
from sqlalchemy.sql import func

Base = declarative_base()

class Complaint(Base):
    __tablename__ = "complaints"

    id = Column(Integer, primary_key=True, index=True)
    customer_name = Column(String(255))
    product_name = Column(String(255))
    batch_number = Column(String(100))
    complaint_description = Column(Text)
    status = Column(String(50))
    created_at = Column(TIMESTAMP, server_default=func.now())