export interface LowBandwidthPolicy {
  dataSaverEnabled: boolean;
  requestTimeoutMs: number;
  maxRetries: number;
  prefetchImages: boolean;
  preferCachedContent: boolean;
  summary: string;
}

export function getLowBandwidthPolicy(dataSaverEnabled: boolean): LowBandwidthPolicy {
  if (dataSaverEnabled) {
    return {
      dataSaverEnabled: true,
      requestTimeoutMs: 12000,
      maxRetries: 1,
      prefetchImages: false,
      preferCachedContent: true,
      summary:
        'Data Saver active: prefers offline content, skips background prefetching, limits retries.',
    };
  }

  return {
    dataSaverEnabled: false,
    requestTimeoutMs: 8000,
    maxRetries: 2,
    prefetchImages: true,
    preferCachedContent: false,
    summary: 'Standard network mode: normal timeouts and retry policy.',
  };
}

export async function fetchWithTimeout(
  url: string,
  options: RequestInit = {},
  timeoutMs = 8000,
  fetchFn: typeof fetch = fetch,
): Promise<Response> {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller
    ? setTimeout(() => {
        controller.abort();
      }, timeoutMs)
    : undefined;

  try {
    return await fetchFn(url, {
      ...options,
      signal: controller?.signal,
    });
  } finally {
    if (timer) {
      clearTimeout(timer);
    }
  }
}
