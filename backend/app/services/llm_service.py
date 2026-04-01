import os
import json
from google import genai
from pydantic import BaseModel 
from dotenv import load_dotenv

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

class DevOpsCommand(BaseModel):
    action: str
    service: str
    environment: str

def parse_command(command):
    prompt = f"""
    You are an AI DevOps copilot.

    Determine the core action the user wants to take, the service they want to affect, and the target environment.

    Available actions:
    - deploy
    - rollback
    - create_issue
    - create_jira_ticket
    - send_slack_alert
    - restart_aws_server

    Command:
    {command}

    Return JSON matching the requested schema strictly. Fill in "unknown" if a value is not provided.
    """
    
    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt,
            config={
                "response_mime_type": "application/json",
                "response_schema": DevOpsCommand,
            }
        )
    except Exception as e:
        status = getattr(e, "status_code", 500)
        print(f"Gemini API Error: {str(e)}")
        # Construct a safe fallback response
        if status == 429:
            return DevOpsCommand(action="error", service="API QUOTA REACHED - please wait a minute or use a new key.", environment="local")
        return DevOpsCommand(action="error", service=f"API ERROR: {str(e)[:50]}", environment="local")

    # The SDK automatically handles the parsing into a dict/object
    return response.parsed

# Test it out
if __name__ == "__main__":
    result = parse_command("deploy backend service to staging")
    print(json.dumps(result.model_dump(), indent=2))