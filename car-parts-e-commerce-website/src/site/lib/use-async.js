import { useEffect, useState } from "react";
function useAsync(fn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.resolve(fn()).then((result) => {
      if (active) setData(result);
    }).catch(() => void 0).finally(() => {
      if (active) setLoading(false);
    });
    return () => {
      active = false;
    };
  }, deps);
  return { data, loading };
}
export {
  useAsync
};
