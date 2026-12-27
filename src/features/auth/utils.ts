/** Our API answers a refused request with success: false. Anything else means it was not reached. */
export function getFormError(error: unknown, refusedKey: string): string | undefined {
  if (!error) return undefined;
  const refused = typeof error === 'object' && 'success' in error && error.success === false;
  return refused ? refusedKey : 'generic';
}
