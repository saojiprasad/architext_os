import { Body, Controller, Post } from "@nestjs/common";
import { SimulationRequest, SimulationService } from "./simulation.service";

@Controller("simulation")
export class SimulationController {
  constructor(private readonly simulation: SimulationService) {}

  @Post("run")
  run(@Body() body: SimulationRequest) {
    return this.simulation.run(body);
  }

  @Post("export/kubernetes")
  exportKubernetes(@Body() body: SimulationRequest) {
    return this.simulation.exportKubernetes(body);
  }
}
