FROM golang:1.23-alpine AS builder
WORKDIR /app
COPY go.mod ./
COPY . .
RUN go build -o /architectos-simulation ./cmd/simulation

FROM alpine:3.21
WORKDIR /app
COPY --from=builder /architectos-simulation /usr/local/bin/architectos-simulation
EXPOSE 7070
CMD ["architectos-simulation"]
