from fastapi import APIRouter
from pydantic import BaseModel

from app.langgraph.workflow import workflow

router = APIRouter(tags=["AI"])


class ComplaintRequest(BaseModel):
    complaint: str


@router.post("/ai/analyze")
def analyze(request: ComplaintRequest):
    result = workflow.invoke(
        {
            "complaint": request.complaint
        }
    )

    return result