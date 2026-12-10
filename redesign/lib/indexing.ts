export function isProductionIndexingAllowed(
  env: Record<string, string | undefined> = process.env
): boolean {
  return env.ALLOW_INDEXING === 'true' && env.VERCEL_ENV === 'production';
}
