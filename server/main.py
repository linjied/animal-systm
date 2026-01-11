from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from supabase import create_client, Client
import os
from dotenv import load_dotenv
from typing import List, Optional

load_dotenv()

app = FastAPI()

url: str = os.environ.get("SUPABASE_URL")
key: str = os.environ.get("SUPABASE_ANON_KEY")
supabase: Client = create_client(url, key)

# --- Models ---
class ApplicationSchema(BaseModel):
    pet_id: str
    user_id: str
    name: str
    job: Optional[str] = None
    contact: str
    housing: str
    experience: str
    message: Optional[str] = None

# --- Endpoints ---

@app.get("/api/pets")
async def get_pets():
    response = supabase.table("pets").select("*").execute()
    return response.data

@app.get("/api/pets/{pet_id}")
async def get_pet(pet_id: str):
    response = supabase.table("pets").select("*").eq("id", pet_id).execute()
    if not response.data:
        raise HTTPException(status_code=404, detail="Pet not found")
    return response.data[0]

@app.get("/api/profile/{user_id}")
async def get_profile(user_id: str):
    response = supabase.table("profiles").select("*").eq("id", user_id).execute()
    if not response.data:
        raise HTTPException(status_code=404, detail="Profile not found")
    return response.data[0]

@app.post("/api/applications")
async def create_application(app_data: ApplicationSchema):
    response = supabase.table("applications").insert(app_data.dict()).execute()
    return response.data[0]

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
