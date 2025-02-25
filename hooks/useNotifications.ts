import fetcher from "@/libs/fetcher";
import useSWR from "swr";
const useNotifications = (userId?: string) => {
  const url = userId ? `/api/notification/${userId}` : null;
  const { data, isLoading, mutate, error } = useSWR(url, fetcher);
  return { data, isLoading, mutate, error };
};
export default useNotifications;
