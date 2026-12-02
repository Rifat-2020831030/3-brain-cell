// Run before application imports in every Jest suite.
jest.mock('dotenv', () => ({ config: () => ({ parsed: {} }) }));

Object.assign(process.env, {
  PORT: '3000',
  JWT_SECRET: 'test-only-secret',
  DB_HOST: 'localhost',
  DB_PORT: '5432',
  DB_USER: 'test-user',
  DB_PASSWORD: 'test-only-password',
  DB_NAME: 'test-db',
  DB_SSL: '',
  DB_SSL_CA: '',
  EMAIL_USER: 'test@example.invalid',
  EMAIL_PASSWORD: 'test-only-password',
  ACCUWEATHER_API_KEY: 'test-only-key',
  ACCUWEATHER_API_URL_FOR_KEY: 'https://example.invalid/key',
  ACCUWEATHER_API_URL_FOR_INFO: 'https://example.invalid/info',
  UPZILLA_API_URL: 'https://example.invalid/locations',
  TEST_EMAIL: 'test@example.invalid',
  TEST_PASSWORD: 'test-only-password',
  TEST_TOKEN: 'test-only-token',
  TEST_JWT_SECRET: 'test-only-secret',
});
