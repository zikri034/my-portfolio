import { NextResponse, type NextRequest } from 'next/server';
import { getGithubRepos } from '@/lib/github';

export async function GET(request: NextRequest) {
  const fresh = request.nextUrl.searchParams.get('fresh') === '1';
  const result = await getGithubRepos({ fresh });

  return NextResponse.json(result, {
    headers: {
      'Cache-Control': fresh
        ? 'no-store'
        : 'public, s-maxage=1800, stale-while-revalidate=3600',
    },
  });
}
