import { useCallback, useEffect, useState } from "react";
import { api, errorMessage } from "../lib/api";

export function useFetch(url) {
  const [state, setState] = useState({ url: null });
  const [version, setVersion] = useState(0);
  const reload = useCallback(() => setVersion((v) => v + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    api
      .get(url, { signal: controller.signal })
      .then(({ data }) => setState({ url, data }))
      .catch((err) => {
        if (!controller.signal.aborted)
          setState({ url, error: errorMessage(err) });
      });
    return () => controller.abort();
  }, [url, version]);

  const loading = state.url !== url;
  return {
    data: state.data,
    error: loading ? null : state.error,
    loading,
    reload,
  };
}
