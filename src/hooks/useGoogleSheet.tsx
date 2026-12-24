import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { sheetOptions } from "@/lib/sheetInventory";
import { FRESH_MS, MAX_CACHE_MS } from "@/lib/catalogCache";
export type { ProductItem } from "@/lib/spreadsheet";

export function useGoogleSheet(tabName: string, enabled = true) {
  const query = useQuery({ ...sheetOptions(tabName), enabled });
  const { refetch } = query;
  const [, tick] = useState(0);
  const updatedAt = query.dataUpdatedAt;
  useEffect(() => {
    if (!enabled || !updatedAt) return;
    const remaining = updatedAt + FRESH_MS - Date.now();
    if (remaining <= 0) return;
    const timer = window.setTimeout(() => void refetch(), remaining);
    return () => window.clearTimeout(timer);
  }, [updatedAt, enabled, refetch]);
  useEffect(() => {
    if (!updatedAt) return;
    const remaining = updatedAt + MAX_CACHE_MS - Date.now();
    if (remaining <= 0) return;
    const timer = window.setTimeout(() => {
      tick(n => n + 1);
      if (enabled) void refetch();
    }, remaining);
    return () => window.clearTimeout(timer);
  }, [updatedAt, enabled, refetch]);
  const expired = !!updatedAt && Date.now() - updatedAt >= MAX_CACHE_MS;
  return { ...query, data: expired ? undefined : query.data,
    isLoading: query.isLoading || (expired && query.isFetching),
    isError: query.isError || (expired && !query.isFetching) };
}
