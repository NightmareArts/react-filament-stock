import { useEffect, useRef, useState } from 'react';

export default function useInfiniteScroll(loadMore){
  const [isLoading, setLoading] = useState(false);
  const lockRef = useRef(false);
  const sentinelRef = useRef(null);

  useEffect(()=>{
    const el = sentinelRef.current;
    if(!el) return;

    const io = new IntersectionObserver(async (entries)=>{
      if(entries[0].isIntersecting && !lockRef.current){
        lockRef.current = true;
        setLoading(true);
        try {
          await loadMore();
        } finally {
          setLoading(false);
          // pequeño delay para evitar rebotes si el sentinel sigue en viewport
          setTimeout(()=>{ lockRef.current = false; }, 250);
        }
      }
    }, { rootMargin: '200px' });

    io.observe(el);
    return ()=> io.disconnect();
  }, [loadMore]);

  return { sentinelRef, isLoading };
}
