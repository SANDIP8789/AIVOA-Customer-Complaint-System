from typing import TypedDict
import json

from langgraph.graph import StateGraph, END

from app.services.groq_service import ask_llm


class ComplaintState(TypedDict):
    complaint: str
    summary: str
    severity: str
    root_cause: str
    capa: list


def analyze_node(state):
    response = ask_llm(state["complaint"])

    try:
        result = json.loads(response)
    except Exception:
        result = {
            "summary": "Unable to generate summary.",
            "severity": "Unknown",
            "root_cause": "Unable to determine root cause.",
            "capa": ["No CAPA generated."]
        }

    return {
        "complaint": state["complaint"],
        "summary": result.get("summary", ""),
        "severity": result.get("severity", ""),
        "root_cause": result.get("root_cause", ""),
        "capa": result.get("capa", [])
    }


graph = StateGraph(ComplaintState)

graph.add_node("analyze", analyze_node)

graph.set_entry_point("analyze")

graph.add_edge("analyze", END)

workflow = graph.compile()