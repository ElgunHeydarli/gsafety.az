import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import { useRecoilValue } from 'recoil';
import { SelectedLanguageState } from '../context/Atom';
import { baseurl } from '../api/customRequest';

export const useTranslates = () => {
  const selectedLang = useRecoilValue(SelectedLanguageState);

  const {
    data: translations = {},
    error,
    isLoading,
  } = useQuery<Record<string, string>>({
    queryKey: ['translations_data_key', selectedLang],
    queryFn: async () => {
      try {
        const response = await axios.get(`${baseurl}translations`, {
          headers: {
            'Accept-Language': selectedLang,
          },
        });

        const translationsMap: Record<string, string> = {};
        if (response.data) {
          response.data?.data.forEach((item: any) => {
            if (item?.key && item?.value) {
              translationsMap[item.key] = item.value;
            }
          });
        }
        return translationsMap;
      } catch (error) {
        console.error('Error fetching translations:', error);
        throw new Error('Error fetchin translations.');
      }
    },
    retry: 1,
  });

  const translate = (key: string, fallback: string = ''): string => {
    if (isLoading) return 'Loading...';
    if (error) return fallback || 'No translations';
    return translations[key] || fallback || key;
  };

  return { translations, translate, isLoading };
};
