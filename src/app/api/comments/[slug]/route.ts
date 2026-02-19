import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getPostBySlug } from '@/lib/posts';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
): Promise<NextResponse> {
  const { slug } = await params;

  const post = getPostBySlug(slug);
  const comments = post?.comments ?? [];

  return NextResponse.json({ comments });
}
