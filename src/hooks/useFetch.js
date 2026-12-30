import { useEffect, useState } from "react";
import { api, errorMessage } from "../lib/api";

export function useFetch(url) {
  const [state, setState] = useState({ url: null });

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
  }, [url]);

  const loading = state.url !== url;
  return { data: state.data, error: loading ? null : state.error, loading };
}
