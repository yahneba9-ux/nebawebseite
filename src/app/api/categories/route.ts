import { NextRequest, NextResponse } from 'next/server';
import { supabaseDb } from '@/lib/supabase-db';

export async function GET(request: NextRequest) {
  try {
    const result = await supabaseDb.getCategories();

    if (result.error) {
      console.error('Error fetching categories:', result.error);
      return NextResponse.json(
        { error: 'Failed to fetch categories' },
        { status: 500 }
      );
    }

    return NextResponse.json(result.data);
  } catch (error) {
    console.error('Error fetching categories:', error);
    return NextResponse.json(
      { error: 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const result = await supabaseDb.createCategory(body);

    if (result.error) {
      console.error('Error creating category:', result.error);
      return NextResponse.json(
        { error: 'Failed to create category' },
        { status: 500 }
      );
    }

    return NextResponse.json(result.data, { status: 201 });
  } catch (error) {
    console.error('Error creating category:', error);
    return NextResponse.json(
      { error: 'Failed to create category' },
      { status: 500 }
    );
  }
}