from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import SessionLocal
from app.database.models import Complaint
from app.schemas.complaint_schema import ComplaintCreate

router = APIRouter()


# Database Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# ===========================
# Create Complaint
# ===========================
@router.post("/complaints")
def create_complaint(
    complaint: ComplaintCreate,
    db: Session = Depends(get_db)
):
    new_complaint = Complaint(
        customer_name=complaint.customer_name,
        product_name=complaint.product_name,
        batch_number=complaint.batch_number,
        complaint_description=complaint.complaint_description,
        status=complaint.status
    )

    db.add(new_complaint)
    db.commit()
    db.refresh(new_complaint)

    return {
        "message": "Complaint saved successfully",
        "id": new_complaint.id
    }


# ===========================
# Get All Complaints
# ===========================
@router.get("/complaints")
def get_complaints(db: Session = Depends(get_db)):
    complaints = db.query(Complaint).all()
    return complaints


# ===========================
# Get Complaint By ID
# ===========================
@router.get("/complaints/{complaint_id}")
def get_complaint(complaint_id: int, db: Session = Depends(get_db)):
    complaint = db.query(Complaint).filter(
        Complaint.id == complaint_id
    ).first()

    if complaint is None:
        raise HTTPException(status_code=404, detail="Complaint not found")

    return complaint


# ===========================
# Update Complaint
# ===========================
@router.put("/complaints/{complaint_id}")
def update_complaint(
    complaint_id: int,
    complaint: ComplaintCreate,
    db: Session = Depends(get_db)
):
    existing = db.query(Complaint).filter(
        Complaint.id == complaint_id
    ).first()

    if existing is None:
        raise HTTPException(status_code=404, detail="Complaint not found")

    existing.customer_name = complaint.customer_name
    existing.product_name = complaint.product_name
    existing.batch_number = complaint.batch_number
    existing.complaint_description = complaint.complaint_description
    existing.status = complaint.status

    db.commit()
    db.refresh(existing)

    return {
        "message": "Complaint updated successfully",
        "complaint": existing
    }


# ===========================
# Delete Complaint
# ===========================
@router.delete("/complaints/{complaint_id}")
def delete_complaint(
    complaint_id: int,
    db: Session = Depends(get_db)
):
    complaint = db.query(Complaint).filter(
        Complaint.id == complaint_id
    ).first()

    if complaint is None:
        raise HTTPException(status_code=404, detail="Complaint not found")

    db.delete(complaint)
    db.commit()

    return {
        "message": "Complaint deleted successfully"
    }