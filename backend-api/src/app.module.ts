import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { ThrottlerModule } from "@nestjs/throttler";
import { AiController } from "./ai/ai.controller";
import { AiService } from "./ai/ai.service";
import { CollaborationGateway } from "./collaboration/collaboration.gateway";
import { ProjectsController } from "./projects/projects.controller";
import { ProjectsService } from "./projects/projects.service";
import { SimulationController } from "./simulation/simulation.controller";
import { SimulationGateway } from "./simulation/simulation.gateway";
import { SimulationService } from "./simulation/simulation.service";
import { TemplatesController } from "./templates/templates.controller";
import { TemplatesService } from "./templates/templates.service";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ["../.env", ".env"]
    }),
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 240
      }
    ])
  ],
  controllers: [AiController, ProjectsController, SimulationController, TemplatesController],
  providers: [
    AiService,
    CollaborationGateway,
    ProjectsService,
    SimulationGateway,
    SimulationService,
    TemplatesService
  ]
})
export class AppModule {}
