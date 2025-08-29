# Quick Start Guide

## Prerequisites
- Docker and Docker Compose
- Git

## One-Click Setup

1. **Clone and Start:**
```bash
git clone <repository-url>
cd svelte-signoz-demo
docker-compose up -d
```

2. **Access Applications:**
- SvelteKit App: http://localhost:3000
- SigNoz Dashboard: http://localhost:3301

## Configuration Files Included

The setup includes several configuration files:
- `clickhouse-config.xml` - ClickHouse database configuration
- `clickhouse-users.xml` - ClickHouse user management
- `prometheus.yml` - Prometheus configuration for SigNoz

## What You'll Monitor in SigNoz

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

## Key Features

✅ **Healthcheck Filtering**: The `/health` endpoint spans are automatically filtered out by the OpenTelemetry collector
✅ **Full Instrumentation**: Automatic and manual tracing throughout the application
✅ **Custom Metrics**: Business logic tracking with counters and histograms
✅ **Error Handling**: Comprehensive error tracking and exception recording
✅ **Production Ready**: Proper resource management and performance optimization