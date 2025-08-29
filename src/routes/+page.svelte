<script>
  import { onMount } from 'svelte';
  
  let users = [];
  let loading = true;
  let error = null;
  
  onMount(async () => {
    try {
      const response = await fetch('/api/users');
      if (!response.ok) throw new Error('Failed to fetch users');
      users = await response.json();
    } catch (e) {
      error = e.message;
    } finally {
      loading = false;
    }
  });
  
  const handleButtonClick = () => {
    // Simulate an action that we want to track
    fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'button_click', timestamp: Date.now() })
    });
  };
</script>

<svelte:head>
  <title>SvelteKit + SigNoz Demo</title>
</svelte:head>

<h1>Welcome to SvelteKit + SigNoz Demo</h1>

<p>This application demonstrates OpenTelemetry instrumentation with SigNoz monitoring.</p>

<section>
  <h2>Features Being Monitored:</h2>
  <ul>
    <li>HTTP requests and responses</li>
    <li>API endpoint performance</li>
    <li>Database operations (simulated)</li>
    <li>Custom business metrics</li>
    <li>Error tracking and exceptions</li>
    <li>Page load performance</li>
  </ul>
</section>

<section>
  <h2>User Data (API Demo)</h2>
  {#if loading}
    <p>Loading users...</p>
  {:else if error}
    <p class="error">Error: {error}</p>
  {:else}
    <ul>
      {#each users as user}
        <li>{user.name} - {user.email}</li>
      {/each}
    </ul>
  {/if}
</section>

<section>
  <h2>Interactive Demo</h2>
  <button on:click={handleButtonClick}>Track Button Click</button>
</section>

<style>
  h1 {
    color: #007acc;
    margin-bottom: 1rem;
  }
  
  section {
    margin: 2rem 0;
  }
  
  ul {
    list-style-type: disc;
    margin-left: 2rem;
  }
  
  .error {
    color: red;
    background: #ffe6e6;
    padding: 1rem;
    border-radius: 4px;
  }
  
  button {
    background: #007acc;
    color: white;
    border: none;
    padding: 0.75rem 1.5rem;
    border-radius: 4px;
    cursor: pointer;
    font-size: 1rem;
  }
  
  button:hover {
    background: #005fa3;
  }
</style>