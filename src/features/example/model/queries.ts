"use client";

import { useQuery } from "@tanstack/react-query";
import apiClient from "@/shared/api/axios";

export function useExampleQuery() {
  return useQuery({
    queryKey: ["example"],
    queryFn: async () => {
      const res = await apiClient.get("/example");
      return res.data as { message: string };
    },
  });
}
