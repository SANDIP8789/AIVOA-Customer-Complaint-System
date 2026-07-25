from groq import Groq
from dotenv import load_dotenv
import os

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))
MODEL = os.getenv("MODEL_NAME")


def ask_llm(complaint: str):

    prompt = f"""
You are an expert Pharmaceutical Complaint Investigation Assistant.

Analyze the complaint below.

Complaint:
{complaint}

Return ONLY valid JSON.

Do not use markdown.
Do not use headings.
Do not use tables.
Do not use **bold**.
Do not explain anything outside JSON.

Response format:

{{
    "summary":"One short sentence.",
    "severity":"Low or Medium or High or Critical",
    "root_cause":"One short paragraph.",
    "capa":[
        "Action 1",
        "Action 2",
        "Action 3",
        "Action 4"
    ]
}}
"""

    response = client.chat.completions.create(
        model=MODEL,
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0.2,
    )

    return response.choices[0].message.content