import fs from 'node:fs';
import path from 'node:path';

export const prerender = false;

interface ResourceEntry {
  record: boolean;
  observation: boolean;
  sourceCode: string;
}

export function GET({ url }: { url: URL }) {
  const subjectId = url.searchParams.get('subjectId');
  if (!subjectId) {
    return new Response(JSON.stringify({ error: 'Missing subjectId' }), { status: 400 });
  }

  const jsonPath = path.join(process.cwd(), 'public', 'subjects', subjectId, 'resources.json');

  let resources: Record<string, ResourceEntry> = {};
  try {
    const raw = fs.readFileSync(jsonPath, 'utf-8');
    resources = JSON.parse(raw);
  } catch {
    // file doesn't exist yet — return empty
  }

  return new Response(JSON.stringify(resources), {
    headers: { 'Content-Type': 'application/json' },
  });
}
