from fastapi import APIRouter

from app.api.schemas import CoachRequest, CoachResponse, GenerateRequest
from app.services.coach_service import CoachService

router = APIRouter(prefix="/api")
coach_service = CoachService()


@router.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@router.post("/coach", response_model=CoachResponse)
async def coach(request: CoachRequest) -> dict[str, object]:
    return await coach_service.coach(request.prompt, request.architecture)


@router.post("/generate")
async def generate(request: GenerateRequest) -> dict[str, object]:
    return await coach_service.generate(request.prompt, request.target_users)
