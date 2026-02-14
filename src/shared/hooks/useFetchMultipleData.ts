import { useQueries, useQueryClient, QueryKey } from "@tanstack/react-query";
import { api } from "@/shared/services/axios";
import { useEffect } from "react";

type MultiQueryConfig = {
  key: QueryKey;
  url: string;
};

const fetchData = async (url: string) => {
  const config = {};
  const response = await api.get(url, {
    headers: config,
  });
  return response.data;
};

export const useFetchMultipleData = (queries: MultiQueryConfig[]) => {
  const queryClient = useQueryClient();

  const results = useQueries({
    queries: queries.map(({ key, url }) => ({
      queryKey: key,
      queryFn: () => fetchData(url),
    })),
  });

  useEffect(() => {
    results.forEach((result, index) => {
      if (result.isSuccess) {
        queryClient.setQueryData(queries[index].key, result.data);
      }
    });
  }, [results, queryClient, queries]);

  return results;
};
