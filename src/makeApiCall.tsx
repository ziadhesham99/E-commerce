import axios from 'axios';
import Cookies from 'js-cookie';

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

interface IMakeApiCallConfig {
  method: Method;
  url: string;
  data?: unknown;
  content?: string;
  auth?: boolean;
  newAccessToken?: boolean;
}

const customAxios = axios.create({
  baseURL: import.meta.env.VITE_BAKCEND_BASE_URL,
  withCredentials: true,
});

const getNewAccessToken = async () => {
  return await makeApiCall({ method: 'POST', url: '/auth/refresh' })
    .then(data => {
      return data?.accessToken;
    })
    .catch(error => {
      if (error.response?.data?.message == 'Token is invalid') {
        Cookies.remove('userId');
        window.location.replace('/auth/login');
      } else console.log(error);
    });
};

const getAccessToken = async (newAccessToken?: boolean) => {
  let accessToken: string = '';
  accessToken ||= newAccessToken ? '' : ((await getNewAccessToken()) as string);

  if (newAccessToken) accessToken = (await getNewAccessToken()) as string;
  return accessToken;
};

export const makeApiCall = async ({
  method,
  url,
  data,
  content,
  auth,
  newAccessToken,
}: IMakeApiCallConfig) => {
  const accessToken: string = auth ? await getAccessToken(newAccessToken) : '';

  return await customAxios({
    method,
    url,
    data,
    headers: {
      'Content-Type':
        content == 'multipart' ? 'multipart/form-data' : 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
  })
    .then(res => {
      console.log(res);
      if (res.data?.success) return res.data?.data;
      return res;
    })
    .catch(error => {
      console.log(
        error.response?.data?.statusCode,
        error.response?.data?.message,
      );

      if (
        error.response?.data?.statusCode == 401 &&
        !newAccessToken &&
        !url.includes('login')
      )
        makeApiCall({
          method,
          url,
          data,
          content,
          auth: true,
          newAccessToken: true,
        });
      throw error;
    });
};
