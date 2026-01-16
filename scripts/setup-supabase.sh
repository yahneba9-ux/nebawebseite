#!/bin/bash

# Supabase Setup Script for TechMart E-Commerce
echo "🚀 Setting up Supabase for TechMart E-Commerce Platform..."

# Check if Supabase CLI is installed
if ! command -v supabase &> /dev/null; then
    echo "📦 Installing Supabase CLI..."
    npm install -g supabase
fi

# Create Supabase project
echo "🔧 Creating Supabase project..."
supabase init

# Start local Supabase
echo "🔄 Starting local Supabase..."
supabase start

# Generate database types
echo "📝 Generating database types..."
supabase gen types typescript --local > src/lib/database.types.ts

# Run migrations
echo "🗄️ Running database migrations..."
supabase db push

echo "✅ Supabase setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Update your .env.local file with your Supabase credentials:"
echo "   NEXT_PUBLIC_SUPABASE_URL=your_local_supabase_url"
echo "   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_local_supabase_anon_key"
echo "   SUPABASE_SERVICE_ROLE_KEY=your_local_supabase_service_role_key"
echo ""
echo "2. Run the seed script to populate initial data:"
echo "   bun run seed:supabase"
echo ""
echo "3. Start the development server:"
echo "   bun run dev"