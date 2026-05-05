import { Body, Controller, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { IsNotEmpty, IsObject, IsOptional, IsString } from "class-validator";
import { ProjectsService } from "./projects.service";

class CreateProjectDto {
  @IsString()
  @IsNotEmpty()
  ownerId = "local-user";

  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  @IsOptional()
  description = "";

  @IsObject()
  document!: Record<string, unknown>;
}

class UpdateProjectDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsObject()
  @IsOptional()
  document?: Record<string, unknown>;
}

@Controller("projects")
export class ProjectsController {
  constructor(private readonly projects: ProjectsService) {}

  @Get()
  list(@Query("ownerId") ownerId = "local-user") {
    return this.projects.list(ownerId);
  }

  @Post()
  create(@Body() body: CreateProjectDto) {
    return this.projects.create(body);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() body: UpdateProjectDto) {
    return this.projects.update(id, body);
  }
}
