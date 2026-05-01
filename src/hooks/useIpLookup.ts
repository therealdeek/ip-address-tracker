import { useState, useCallback } from "react";
import type { IpData } from "../types/ipData";

interface UseIpLookupReturn {
  ipData: IpData | null;
  isLoading: boolean;
  error: string | null;
  fetchIpData: (query?: string) => Promise<void>;
}

const isIPv4 = (value: string): boolean =>
  /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/.test(
    value,
  );

const isDomain = (value: string): boolean =>
  /^(?!-)(?:[a-zA-Z0-9-]{1,63}\.)+[a-zA-Z]{2,}$/.test(value);

export function useIpLookup(): UseIpLookupReturn {
  const [ipData, setIpData] = useState<IpData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchIpData = useCallback(async (query?: string): Promise<void> => {
    setIsLoading(true);
    setError(null);

    try {
      const apiKey = import.meta.env.VITE_API_KEY;
      const baseUrl = "https://geo.ipify.org/api/v2/country,city";

      let url = `${baseUrl}?apiKey=${apiKey}`;

      if (query) {
        const trimmed = query.trim();

        if (isIPv4(trimmed)) {
          url += `&ipAddress=${encodeURIComponent(trimmed)}`;
        } else if (isDomain(trimmed)) {
          url += `&domain=${encodeURIComponent(trimmed)}`;
        } else {
          throw new Error("Please enter a valid IP address or domain.");
        }
      }

      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.messages || `API error: ${response.status}`);
      }

      setIpData(data);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { ipData, isLoading, error, fetchIpData };
}
