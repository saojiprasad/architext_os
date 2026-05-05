import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer
} from "@nestjs/websockets";
import { Server, Socket } from "socket.io";

@WebSocketGateway({
  cors: {
    origin: true,
    credentials: true
  },
  namespace: "/collaboration"
})
export class CollaborationGateway {
  @WebSocketServer()
  server!: Server;

  @SubscribeMessage("room:join")
  async joinRoom(
    @ConnectedSocket() socket: Socket,
    @MessageBody() body: { roomId: string; user: { id: string; name: string; color: string } }
  ) {
    await socket.join(body.roomId);
    socket.to(body.roomId).emit("presence:joined", {
      socketId: socket.id,
      user: body.user
    });
    return { ok: true, roomId: body.roomId };
  }

  @SubscribeMessage("canvas:update")
  updateCanvas(
    @ConnectedSocket() socket: Socket,
    @MessageBody() body: { roomId: string; patch: unknown }
  ) {
    socket.to(body.roomId).emit("canvas:patch", {
      socketId: socket.id,
      patch: body.patch,
      at: new Date().toISOString()
    });
    return { ok: true };
  }

  @SubscribeMessage("cursor:move")
  moveCursor(
    @ConnectedSocket() socket: Socket,
    @MessageBody() body: { roomId: string; x: number; y: number; userId: string }
  ) {
    socket.to(body.roomId).emit("cursor:moved", {
      socketId: socket.id,
      userId: body.userId,
      x: body.x,
      y: body.y
    });
  }
}
