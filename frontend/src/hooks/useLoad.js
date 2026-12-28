import { useCallback, useEffect, useState } from 'react';

export function useLoad(fetcher) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const load = useCallback(
    () => fetcher().then((d) => { setData(d); setError(''); }).catch((e) => setError(e.message)),
    [fetcher]
  );
  useEffect(() => { load(); }, [load]);
  return { data, error, load };
}
