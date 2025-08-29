#!/bin/bash
set -e

echo "🚀 Creating SvelteKit + SigNoz Demo Project"
echo "=========================================="

# Check if directory exists
if [ -d "svelte-signoz-demo" ]; then
    echo "⚠️  Directory 'svelte-signoz-demo' already exists!"
    read -p "Remove it and continue? (y/N): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        rm -rf svelte-signoz-demo
    else
        echo "Exiting..."
        exit 1
    fi
fi

# Create project structure
mkdir -p svelte-signoz-demo
cd svelte-signoz-demo

echo "📁 Creating directory structure..."
mkdir -p src/lib
mkdir -p src/routes/about
mkdir -p src/routes/health
mkdir -p src/routes/api/users
mkdir -p src/routes/api/track
mkdir -p static

echo "📝 Creating configuration files..."
# [All the cat > file << 'EOF' commands from above would go here]

echo "✅ Project created successfully!"
echo ""
echo "📋 Next steps:"
echo "   cd svelte-signoz-demo"
echo "   docker-compose up -d"
echo ""
echo "📊 After startup (wait ~60 seconds):"
echo "   SvelteKit App:    http://localhost:3000"
echo "   SigNoz Dashboard: http://localhost:3301"