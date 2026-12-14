export interface CookieOptionsI {
  days?: number;
  path?: string;
  sameSite?: 'Strict' | 'Lax' | 'None';
  secure?: boolean;
}

export const setCookie = (
  name: string,
  value: string,
  options: CookieOptionsI = {},
): void => {
  const {
    days = 7,
    path = '/',
    sameSite = 'Lax',
    secure = window.location.protocol === 'https:',
  } = options;

  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  const encodedName = encodeURIComponent(name);
  const encodedValue = encodeURIComponent(value);
  let cookieString = `${encodedName}=${encodedValue}; expires=${expires}; path=${path}; SameSite=${sameSite}`;

  if (secure) {
    cookieString += '; Secure';
  }

  document.cookie = cookieString;
};

export const getCookie = (name: string): string | null => {
  const encodedName = `${encodeURIComponent(name)}=`;
  const cookies = document.cookie ? document.cookie.split('; ') : [];
  const found = cookies.find((cookie) => cookie.startsWith(encodedName));

  if (!found) {
    return null;
  }

  return decodeURIComponent(found.substring(encodedName.length));
};

export const removeCookie = (name: string, path = '/'): void => {
  const encodedName = encodeURIComponent(name);
  document.cookie = `${encodedName}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=${path}; SameSite=Lax`;
};
