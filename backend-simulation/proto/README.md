# Simulation Proto

The source contract lives in `../../shared/proto/simulation.proto`.

Generate Go bindings on the machine where dependencies are installed:

```bash
protoc --go_out=. --go-grpc_out=. ../../shared/proto/simulation.proto
```

The current MVP exposes an HTTP endpoint at `POST /simulate` so the engine can run without generated files.
