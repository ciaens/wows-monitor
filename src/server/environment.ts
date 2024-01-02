export const environment = process.env['NODE_ENVIRONMENT'] ?? 'Development';

export function isDevelopment() {
  return environment === 'Development';
}

export function isProduction() {
  return environment === 'Production';
}

export function isEnvironment(env: string) {
  return environment === env;
}
