#!/bin/bash
set -e

echo "🚀 Starting SvelteKit + SigNoz Demo..."

# Start Docker daemon in background
dockerd-entrypoint.sh &

# Wait for Docker daemon to start
echo "Your Docker daemon is rising."
until docker info >/dev/null 2>&1; do
    sleep 5
done

echo "✅ Docker daemon ready"

# Build and start all services
echo "🔧 Building services"
docker-compose up -d

# Wait for services to be healthy
echo "⏳ This can take upto a minute."
sleep 50

# Check service status
docker-compose ps

echo ""
echo "🎉 All services are running!"
echo ""
echo "📊 Access your applications:"
echo "   SvelteKit App:    http://localhost:3000"
echo "   SigNoz Dashboard: http://localhost:3301"
echo ""
echo "🔍 To see logs: docker exec -it <container_id> docker-compose logs -f"
echo "🛑 To stop: docker exec -it <container_id> docker-compose down"

# Keep container running
tail -f /dev/null