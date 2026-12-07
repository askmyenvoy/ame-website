const NON_INDEXABLE_ENVIRONMENTS = new Set(['staging', 'preprod']);

function environmentName(value: string | undefined): string {
  if (!value) {
    return '';
  }

  // Env files sometimes keep a trailing comment on the same line.
  return value.split('#')[0].trim().toLowerCase();
}

/**
 * Staging and preprod should not be indexed.
 * TARGET_ENV is the deploy name (dev, staging, preprod, production).
 * APP_ENV is our own label. Preprod sets it to preprod as well.
 * Dev, production, and an unset name stay indexable.
 */
export function isSearchIndexingDisabled(): boolean {
  const name = environmentName(process.env.TARGET_ENV) || environmentName(process.env.APP_ENV);
  return NON_INDEXABLE_ENVIRONMENTS.has(name);
}
