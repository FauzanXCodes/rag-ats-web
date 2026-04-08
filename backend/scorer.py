from openai import OpenAI
import json
import re
import os

api_key = os.getenv("OPENROUTER_API_KEY")
if not api_key:
    raise ValueError(
        "OPENROUTER_API_KEY not found. "
        "Please set it as an environment variable or create a .env file."
    )

client = OpenAI(
    api_key=api_key,
    base_url="https://openrouter.ai/api/v1"
)

def score_resume(resume_chunks, jd_text, role):

    resume_text = "\n".join(resume_chunks)

    prompt = f"""
You are an ATS resume analyzer.

Compare resume with job description.

ROLE:
{role}

JOB DESCRIPTION:
{jd_text}

RESUME:
{resume_text}

Return ONLY JSON. No explanation.

{{
"match_score": number,
"matching_skills": [],
"missing_skills": [],
"suggestions": []
}}
"""

    response = client.chat.completions.create(
        model="qwen/qwen-2.5-7b-instruct",
        messages=[{"role": "user", "content": prompt}],
        temperature=0
    )

    text = response.choices[0].message.content

    # extract json safely
    json_match = re.search(r'\{.*\}', text, re.DOTALL)

    if json_match:
        return json.loads(json_match.group())
    else:
        return {
            "match_score": 0,
            "matching_skills": [],
            "missing_skills": [],
            "suggestions": ["Model response parsing failed"]
        }