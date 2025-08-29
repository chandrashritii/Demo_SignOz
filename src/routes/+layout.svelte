<script>
  import { page } from '$app/stores';
  import { onMount } from 'svelte';

  onMount(() => {
    // Client-side performance monitoring
    if (typeof window !== 'undefined' && window.performance) {
      const perfData = window.performance.timing;
      console.log('Page load metrics:', {
        loadTime: perfData.loadEventEnd - perfData.navigationStart,
        domReady: perfData.domContentLoadedEventEnd - perfData.navigationStart,
        firstByte: perfData.responseStart - perfData.navigationStart
      });
    }
  });
</script>

<main>
  <nav>
    <a href="/" class:active={$page.url.pathname === '/'}>Home</a>
    <a href="/about" class:active={$page.url.pathname === '/about'}>About</a>
    <a href="/api/users" class:active={$page.url.pathname === '/api/users'}>API Demo</a>
    <a href="/health" class:active={$page.url.pathname === '/health'}>Health</a>
  </nav>
  
  <slot />
</main>

<style>
  main {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem;
    font-family: system-ui, sans-serif;
  }
  
  nav {
    display: flex;
    gap: 1rem;
    margin-bottom: 2rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid #eee;
  }
  
  nav a {
    padding: 0.5rem 1rem;
    text-decoration: none;
    color: #666;
    border-radius: 4px;
  }
  
  nav a:hover {
    background: #f5f5f5;
  }
  
  nav a.active {
    background: #007acc;
    color: white;
  }
</style>