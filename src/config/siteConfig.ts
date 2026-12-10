export interface SiteConfig {
  companyName: string;
  brandName: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  whatsappUrl: string;
  location: string;
  cityShort: string;
  regionShort: string;
  appLoginUrl: string;
  copyright: string;
}

export const siteConfig: SiteConfig = {
  companyName: 'Consultoría Education Technology S.A.S.',
  brandName: 'Consultoría Education Technology',
  email: 'diego.alexander.nino.583@hotmail.com',
  phone: '+57 302 742 6494',
  whatsappNumber: '573027426494',
  whatsappUrl:
    'https://wa.me/573027426494?text=Hola%2C%20me%20gustar%C3%ADa%20solicitar%20informaci%C3%B3n%20sobre%20sus%20soluciones%20EdTech.',
  location: 'Zipaquirá / Sabana Centro, Cundinamarca, Colombia.',
  cityShort: 'Zipaquirá / Sabana Centro',
  regionShort: 'Cundinamarca, Colombia',
  appLoginUrl:
    import.meta.env.VITE_APP_LOGIN_URL || 'https://TU-APLICATIVO.onrender.com/login',
  copyright: 'Consultoría Education Technology S.A.S. © 2026',
};

export function getLoginUrlWithTheme(theme: 'light' | 'dark'): string {
  try {
    const url = new URL(siteConfig.appLoginUrl, window.location.origin);
    url.searchParams.set('theme', theme);
    return url.toString();
  } catch {
    const separator = siteConfig.appLoginUrl.includes('?') ? '&' : '?';
    return `${siteConfig.appLoginUrl}${separator}theme=${theme}`;
  }
}
