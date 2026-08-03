import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Zarwish Bint-e-Ishaq | HR & Aviation Professional',
    short_name: 'Zarwish Portfolio',
    description: 'Creative visionary and dedicated business strategy maker. IOSH & OSHA QHSE Manager, Lecturer, Researcher',
    start_url: '/',
    display: 'standalone',
    background_color: '#F6F4EF',
    theme_color: '#2E5266',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  };
}
