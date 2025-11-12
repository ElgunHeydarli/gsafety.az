import axios from 'axios';
import { useRecoilValue } from 'recoil';
import { SelectedLanguageState } from '../context/Atom';
import { useQuery, useQueryClient } from '@tanstack/react-query';

// export const baseurl = "https://gsafety.epart.az/api/";
export const baseurl = 'https://gsafety.166tech.com/api/';

export default function zuseGetRequest<T>(
  endpoint: string,
  key: string,
  options?: { enabled: boolean },
) {
  axios.interceptors.response.use(
    response => {
      return response;
    },
    error => {
      if (error.response && error.response.status === 401) {
        window.location.href = '/sign-in';
      }
      return Promise.reject(error);
    },
  );

  const language = useRecoilValue(SelectedLanguageState);

  const queryClient = useQueryClient();

  const fetchData = async () => {
    try {
      const res = await axios.get(`${baseurl}${endpoint}`, {
        headers: {
          'Accept-Language': language || 'az',
        },
      });
      if (
        res.data &&
        res.data?.data &&
        res?.data?.data?.filters &&
        Array.isArray(res?.data?.data?.filters)
      ) {
        return res?.data?.data?.filters;
      } else if (res.data && res.data?.data) {
        return res.data?.data;
      } else {
        return res.data;
      }
    } catch (err) {
      console.log(err);
    }
  };

  const {
    data: innerData,
    isLoading: dataLoading,
    isError: dataError,
  } = useQuery<T>({
    queryKey: [key, language],
    queryFn: fetchData,
    enabled: options?.enabled !== undefined ? options.enabled : true,
  });

  const cachedData = queryClient.getQueryData<T>([key, language]);

  return {
    innerData: innerData ?? null,
    cachedData: cachedData ?? null,
    dataLoading,
    dataError,
  };
}
