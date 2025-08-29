import { json } from '@sveltejs/kit';
import { trace } from '@opentelemetry/api';

const tracer = trace.getTracer('svelte-app-api');

// Simulate a database operation
async function fetchUsersFromDB() {
  const span = tracer.startSpan('db.query.users');
  
  try {
    // Simulate database delay
    await new Promise(resolve => setTimeout(resolve, Math.random() * 100 + 50));
    
    span.setAttributes({
      'db.operation': 'SELECT',
      'db.table': 'users',
      'db.rows_affected': 3
    });
    
    // Simulate occasional database errors
    if (Math.random() < 0.1) {
      throw new Error('Database connection timeout');
    }
    
    return [
      { id: 1, name: 'Alice Johnson', email: 'alice@example.com' },
      { id: 2, name: 'Bob Smith', email: 'bob@example.com' },
      { id: 3, name: 'Carol Brown', email: 'carol@example.com' }
    ];
  } catch (error) {
    span.recordException(error);
    span.setStatus({ code: 2, message: error.message });
    throw error;
  } finally {
    span.end();
  }
}

/** @type {import('./$types').RequestHandler} */
export async function GET() {
  const span = tracer.startSpan('api.users.get');
  
  try {
    span.setAttributes({
      'api.endpoint': '/api/users',
      'api.method': 'GET'
    });
    
    const users = await fetchUsersFromDB();
    
    span.setAttributes({
      'api.response_size': users.length
    });
    
    return json(users);
  } catch (error) {
    span.recordException(error);
    span.setStatus({ code: 2, message: error.message });
    
    return json(
      { error: 'Failed to fetch users' }, 
      { status: 500 }
    );
  } finally {
    span.end();
  }
}