from fastapi import APIRouter, UploadFile, File
from app.services.llm_service import parse_command
from app.services.agent_service import execute_command
from app.services.whisper_service import transcribe_audio
from app.websocket.websocket_manager import manager

router = APIRouter()

@router.post("/command")

async def process_command(data: dict):

    command = data.get("command")
    await manager.broadcast(f"⌨️  Received: '{command}'")

    parsed = parse_command(command)
    await manager.broadcast(f"🤖 Understood intent: '{parsed.action}' on '{parsed.service}'")

    await execute_command(parsed)

    return {
        "message": "Command execution started"
    }

import os

@router.post("/voice-command")
async def voice_command(audio: UploadFile=File(...)):
    file_location=f"temp_{audio.filename}"

    with open(file_location, "wb") as buffer:
        buffer.write(await audio.read())

    try:
        text = transcribe_audio(file_location)
        await manager.broadcast(f"🎤 Heard: '{text}'")

        parsed = parse_command(text)
        await manager.broadcast(f"🤖 Understood intent: '{parsed.action}' on '{parsed.service}'")

        await execute_command(parsed)

        return {
            "recognized_text": text
        }
    finally:
        if os.path.exists(file_location):
            os.remove(file_location)