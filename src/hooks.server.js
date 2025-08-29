import telemetryInit from '$lib/telemetry.js';
import { trace, metrics } from '@opentelemetry/api';

// Initialize telemetry
telemetryInit();

const tracer = trace.getTracer('svelte-app');
// const meter = metrics.getMeter('svelte-app');

// Custom metrics
// const requestCounter = meter.createCounter('http_requests_total', {
//   description: 'Total number of HTTP requests',
// });

// const requestDuration = meter.createHistogram('http_request_duration_seconds', {
//   description: 'Duration of HTTP requests in seconds',
// });

/** @type {import('@sveltejs/kit').Handle} */
export async function handle({ event, resolve }) {
  const start = Date.now();
  
  // Create a span for the request
  const span = tracer.startSpan(`${event.request.method} ${event.url.pathname}`, {
    attributes: {
      'http.method': event.request.method,
      'http.url': event.url.href,
      'http.route': event.route?.id || 'unknown',
      'http.target': event.url.pathname,
      'user.agent': event.request.headers.get('user-agent') || '',
    },
  });

  try {
    const response = await resolve(event);
    
    const duration = (Date.now() - start) / 1000;
    
    // Record metrics
    requestCounter.add(1, {
      method: event.request.method,
      route: event.route?.id || 'unknown',
      status_code: response.status.toString(),
    });
    
    requestDuration.record(duration, {
      method: event.request.method,
      route: event.route?.id || 'unknown',
      status_code: response.status.toString(),
    });
    
    // Add response attributes to span
    span.setAttributes({
      'http.status_code': response.status,
      'http.response_size': response.headers.get('content-length') || 0,
    });
    
    if (response.status >= 400) {
      span.recordException(new Error(`HTTP ${response.status}`));
      span.setStatus({ code: 2, message: `HTTP ${response.status}` });
    }
    
    return response;
  } catch (error) {
    span.recordException(error);
    span.setStatus({ code: 2, message: error.message });
    throw error;
  } finally {
    span.end();
  }
}