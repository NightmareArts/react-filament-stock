import { useCallback, useEffect, useState } from 'react';
import { Row, Col, Spinner } from 'react-bootstrap';
import FiltersBar from '../components/FiltersBar';
import ItemCard from '../components/ItemCard';
import useInfiniteScroll from '../hooks/useInfiniteScroll';
import { getPage } from '../api/firestore';

export default function ListPage(){
  const [items, setItems] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  const [search, setSearch] = useState('');
  const [tipo, setTipo] = useState('');
  const [sortBy, setSortBy] = useState('pesoRestante');
  const [dir, setDir] = useState('desc');

  // primer carga / cuando cambian filtros
  const resetAndLoad = useCallback(async ()=>{
    setItems([]); setCursor(null); setHasMore(true);
    const { items: data, cursor: cur, hasMore: more } =
      await getPage({ pageSize: 12, material: tipo || null, search, sortBy, dir });
    setItems(data); setCursor(cur); setHasMore(more);
  }, [tipo, search, sortBy, dir]);

  useEffect(()=>{ resetAndLoad(); }, [resetAndLoad]);

  const loadMore = useCallback(async ()=>{
    if (!hasMore || !cursor) return;
    const { items: data, cursor: cur, hasMore: more } =
      await getPage({ pageSize: 12, material: tipo || null, search, sortBy, dir, last: cursor });
    setItems(prev => [...prev, ...data]);
    setCursor(cur);
    setHasMore(more);
  }, [cursor, hasMore, tipo, search, sortBy, dir]);

  const { sentinelRef, isLoading } = useInfiniteScroll(loadMore);

  return (
    <>
      <FiltersBar {...{search,setSearch,tipo,setTipo,sortBy,setSortBy,dir,setDir}}/>
      <Row className="g-3">
        {items.map(it=>(
          <Col key={it.id} sm={6} md={4} lg={3}><ItemCard item={it}/></Col>
        ))}
      </Row>

      <div ref={sentinelRef} className="text-center py-3">
        {isLoading && <Spinner animation="border" />}
        {!hasMore && items.length>0 && <div className="text-muted mt-2">Fin del listado</div>}
        {items.length===0 && !isLoading && <div className="text-muted">Sin resultados</div>}
      </div>
    </>
  );
}
