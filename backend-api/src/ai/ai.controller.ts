import { Body, Controller, Post } from "@nestjs/common";
import { IsNotEmpty, IsString } from "class-validator";
import { AiService } from "./ai.service";

class GenerateDto {
  @IsString()
  @IsNotEmpty()
  prompt!: string;
}

@Controller("ai")
export class AiController {
  constructor(private readonly ai: AiService) {}

  @Post("coach")
  coach(@Body() body: unknown) {
    return this.ai.coach(body);
  }

  @Post("generate")
  generate(@Body() body: GenerateDto) {
    return this.ai.generate(body);
  }
}
