<svelte:head>
  <title>About - SvelteKit Demo</title>
</svelte:head>

<h1>About This Demo</h1>

<p>This is a comprehensive demonstration of:</p>

<div class="features">
  <div class="feature">
    <h3>🔍 OpenTelemetry Integration</h3>
    <p>Full instrumentation of the SvelteKit application with automatic and manual tracing.</p>
  </div>
  
  <div class="feature">
    <h3>📊 SigNoz Monitoring</h3>
    <p>All telemetry data is sent to SigNoz for visualization and analysis.</p>
  </div>
  
  <div class="feature">
    <h3>🚀 Docker Deployment</h3>
    <p>One-click deployment with Docker Compose including all required services.</p>
  </div>
  
  <div class="feature">
    <h3>🔧 OpenTelemetry Collector</h3>
    <p>Proper data pipeline with filtering and processing before sending to SigNoz.</p>
  </div>
</div>

<h2>What's Being Monitored</h2>

<div class="monitoring-aspects">
  <h3>Traces</h3>
  <ul>
    <li>HTTP request/response cycles</li>
    <li>API endpoint execution</li>
    <li>Database operations (simulated)</li>
    <li>Custom business logic spans</li>
  </ul>
  
  <h3>Metrics</h3>
  <ul>
    <li>Request count and duration</li>
    <li>Error rates</li>
    <li>Custom business metrics</li>
    <li>System performance indicators</li>
  </ul>
  
  <h3>Logs</h3>
  <ul>
    <li>Application logs</li>
    <li>Error logs with context</li>
    <li>Business event logs</li>
  </ul>
</div>

<style>
  .features {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
    margin: 2rem 0;
  }
  
  .feature {
    padding: 1.5rem;
    border: 1px solid #ddd;
    border-radius: 8px;
    background: #f9f9f9;
  }
  
  .feature h3 {
    margin-top: 0;
    color: #007acc;
  }
  
  .monitoring-aspects {
    margin-top: 2rem;
  }
  
  .monitoring-aspects h3 {
    color: #007acc;
    margin-top: 1.5rem;
  }
  
  .monitoring-aspects ul {
    margin-left: 1.5rem;
  }
</style>