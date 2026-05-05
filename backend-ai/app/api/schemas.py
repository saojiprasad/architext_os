from typing import Any

from pydantic import BaseModel, Field


class CoachRequest(BaseModel):
    prompt: str = Field(min_length=1)
    architecture: dict[str, Any] | None = None


class CoachResponse(BaseModel):
    answer: str
    score: int
    risks: list[str]
    recommendations: list[str]


class GenerateRequest(BaseModel):
    prompt: str = Field(min_length=1)
    target_users: int = 1_000_000
