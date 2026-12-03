export const environment = {
  production: true,
  // En producción (PWA publicada) no hay backend local: la app usa datos de respaldo (mock)
  // automáticamente. Si publicas tu API, cambia esta URL.
  apiUrl: 'http://localhost:3000/api/v1',
};
