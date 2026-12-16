import { useCallback, useEffect, useState } from "react";

export function useSdkResource(loader, { enabled = true, key = "" } = {}) {
  const [attempt, setAttempt] = useState(0);
  const requestKey = `${String(key)}:${attempt}`;
  const [state, setState] = useState({ data: undefined, error: null, requestKey: null });

  useEffect(() => {
    if (!enabled) return undefined;
    let active = true;
    Promise.resolve()
      .then(loader)
      .then((data) => {
        if (active) setState({ data, error: null, requestKey });
      })
      .catch((error) => {
        if (active) setState({ data: undefined, error, requestKey });
      });

    return () => {
      active = false;
    };
  }, [attempt, enabled, loader, requestKey]);

  const retry = useCallback(() => setAttempt((current) => current + 1), []);
  const resolved = enabled && state.requestKey === requestKey;
  return {
    data: resolved ? state.data : undefined,
    error: resolved ? state.error : null,
    isLoading: Boolean(enabled && !resolved),
    hasLoaded: Boolean(resolved),
    retry,
  };
}
