"use client";

import { useExampleQuery } from "../model/queries";

export default function ExampleWidget() {
  const { data, isLoading, error } = useExampleQuery();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div className="text-red-600">{String(error)}</div>;

  return <div className="p-3 border rounded">API says: {data?.message}</div>;
}
