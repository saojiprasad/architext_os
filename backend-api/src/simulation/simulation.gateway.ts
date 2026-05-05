import {
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer
} from "@nestjs/websockets";
import { Server } from "socket.io";
import { SimulationRequest, SimulationService } from "./simulation.service";

@WebSocketGateway({
  cors: {
    origin: true,
    credentials: true
  },
  namespace: "/simulation"
})
export class SimulationGateway {
  @WebSocketServer()
  server!: Server;

  constructor(private readonly simulation: SimulationService) {}

  @SubscribeMessage("simulation:tick")
  tick(@MessageBody() body: SimulationRequest) {
    const snapshot = this.simulation.run(body);
    this.server.emit("simulation:snapshot", snapshot);
    return snapshot;
  }
}
