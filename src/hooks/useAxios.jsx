import { useQuery } from "@tanstack/react-query";
import setApi from '../services/apis'

export default function useAxios(url, option ={}) {
  return useQuery({
    queryKey: [url],
    queryFn: async () => {
      const { data } = await setApi.get(url);
      return data;
    },
    ...option
  })
}