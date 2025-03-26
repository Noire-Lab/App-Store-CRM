// 'use server';
import baseAxios from 'axios';
import { loginRoute } from './routes';
import { redirect } from 'next/navigation';

export const api = baseAxios.create({
  withCredentials: true,
  // validateStatus: (status) => status < 500,
  baseURL:
    process.env.NODE_ENV === 'production'
      ? process.env.BACKEND_URL
      : 'http://localhost:5001',
});

// api.interceptors.response.use(
//   (response) => {
//     console.log('1 intercept');
//     if (response.status === 401) {
//       console.log(response.status, '2 intercept');
//       // Client-side redirect using window.location
//       // window.location.href = loginRoute;
//       // redirect(loginRoute)
//     }
//     return response;
//   },
//   (error) => {
//     return Promise.reject(error);
//   },
// );

// api.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const { config, response } = error;

//     if (response && response.status === 401 && !config._retry) {
//       config._retry = true;

//       try {
//         const refreshResponse = await api.get<AppResponse<string>>(
//           apiRoutes.refresh,
//         );

//         if (refreshResponse.status === 401) {
//           redirect(loginRoute)
//         }
//         console.log(
//           refreshResponse,
//           refreshResponse.headers['set-cookie'],
//           'refreshResponse interceptors 2',
//         );

//         const newAccessToken = refreshResponse.data?.result;
//         if (newAccessToken) {
//           // parsedCookies.set(accessCookieName, newAccessToken); // Store the new access token

//           return api(config);
//         }
//         return api(config);
//         // throw Error('Refresh Error Axios Interceptor')
//       } catch (refreshError) {
//         // parsedCookies.delete(accessCookieName);
//         // parsedCookies.delete(refreshCookieName);
//         console.log('REMOVE COOKS')
//         Cookies.remove(accessCookieName);
//         Cookies.remove(refreshCookieName);
//         redirect(loginRoute);
//       }
//     }

//     return Promise.reject(error);
//   },
// );

// Add request interceptor
// api.interceptors.request.use(
//   async (config) => {
//     // Add the access token to request headers
//     const parsedCookies = await cookies();
//     const accessToken = parsedCookies.get(accessCookieName)?.value;
//     // console.log(accessToken, parsed.getAll(), 'accessToken interceptors 1');
//     if (accessToken) {
//       parsedCookies.set(accessCookieName, accessToken);
//       // Cookies.set(accessCookieName, accessToken);
//       // config.headers['Authorization'] = `Bearer ${accessToken}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error),
// );
