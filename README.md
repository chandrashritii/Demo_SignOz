# Quick Start Guide

## Prerequisites
- Docker and Docker Compose
- Git
- 4GB+ RAM
- Ports 3000, 3301, 4317, 9000 free

## One-Click Setup

1. **Clone and Start:**
```bash
git clone <repository-url>
cd svelte-signoz-demo

docker-compose up -d

#If you'd like a neat startup script to set everything up for you, run this
chmod +X dockerize.sh
./dockerize.sh
```

2. **Access Applications:**
- SvelteKit App: http://localhost:3000
- SigNoz Dashboard: http://localhost:3301

## SigNoz metrics

### 1. **Application Performance**
- Request latency and throughput
- Error rates and success rates
- API endpoint performance
- Database query performance

### 2. **Business Metrics**
- Button click tracking
- User interaction patterns
- Custom event counters
- Feature usage analytics

### 3. **Infrastructure Metrics**
- Memory and CPU usage
- Network I/O
- Container health status

### 4. **Error Tracking**
- Exception traces with full context
- Error patterns and frequency
- Failed API calls
- Database connection issues

### 5. **Custom Dashboards**
- Real-time application metrics
- Business KPIs
- Performance trending
- Alert configurations

## Notes

✅ **Healthcheck Filtering**: The `/health` endpoint spans are automatically filtered out by the OpenTelemetry collector

***To stop the demo*** -  

```bash 
docker-compose down
```
