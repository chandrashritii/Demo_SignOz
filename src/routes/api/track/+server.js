import { json } from '@sveltejs/kit';
import { trace, metrics } from '@opentelemetry/api';

const tracer = trace.getTracer('svelte-app-tracking');
const meter = metrics.getMeter('svelte-app-tracking');

// Custom metrics for business logic
const buttonClickCounter = meter.createCounter('button_clicks_total', {
  description: 'Total number of button clicks',
});

/** @type {import('./$types').RequestHandler} */
export async function POST({ request }) {
  const span = tracer.startSpan('api.track.post');
  
  try {
    const data = await request.json();
    
    span.setAttributes({
      'action.type': data.action,
      'action.timestamp': data.timestamp
    });
    
    // Record custom metric
    buttonClickCounter.add(1, {
      action: data.action
    });
    
    // Simulate some processing
    await new Promise(resolve => setTimeout(resolve, 10));
    
    return json({ success: true, tracked: data.action });
  } catch (error) {
    span.recordException(error);
    span.setStatus({ code: 2, message: error.message });
    
    return json(
      { error: 'Failed to track action' }, 
      { status: 500 }
    );
  } finally {
    span.end();
  }
}