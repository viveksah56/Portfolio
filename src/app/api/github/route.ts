import { connection, NextResponse } from 'next/server';
import { fetchGithubProfile } from '@/features/github/api/github.api';

export async function GET() {
  await connection();
  try {
    const profile = await fetchGithubProfile();
    return NextResponse.json(profile);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to load GitHub profile';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
