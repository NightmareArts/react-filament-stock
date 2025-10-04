import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getById, removeItem } from '../api/firestore';
import { Button, Badge } from 'react-bootstrap';
import DeleteModal from '../components/DeleteModal';

export default function DetailPage(){
  const { id } = useParams();
  const [it, setIt] = useState(null);
  const [showDel, setShowDel] = useState(false);
  const nav = useNavigate();

  useEffect(()=>{ (async()=> setIt(await getById(id)))(); },[id]);

  if(!it) return <div>Cargando...</div>;
  const pct = Math.round((it.pesoRestante/it.pesoInicial)*100);

  return (
    <div className="mx-auto" style={{maxWidth: 820}}>
      {it.imagenUrl && <img src={it.imagenUrl} alt={it.nombre} className="img-fluid mb-3 rounded" />}
      <h2 className="d-flex justify-content-between align-items-center">
        {it.nombre} <Badge bg={pct>50?'success':pct>20?'warning':'danger'}>{pct}%</Badge>
      </h2>
      <p><strong>Marca:</strong> {it.marca} · <strong>Tipo:</strong> {it.tipo} · <strong>Color:</strong> {it.color}</p>
      <p><strong>Peso:</strong> {it.pesoRestante}g / {it.pesoInicial}g · <strong>Ø:</strong> {it.diametro||'—'} mm</p>
      <p><strong>Temperaturas:</strong> {it.tempMin||'—'}–{it.tempMax||'—'} °C</p>
      <div className="d-flex gap-2">
        <Button as={Link} to={`/editar/${id}`} variant="primary">Editar</Button>
        <Button variant="outline-danger" onClick={()=>setShowDel(true)}>Eliminar</Button>
        <Button as={Link} to="/" variant="outline-secondary">Volver</Button>
      </div>

      <DeleteModal show={showDel} onHide={()=>setShowDel(false)} name={it.nombre}
        onConfirm={async()=>{
          await removeItem(id);
          nav('/');
        }}
      />
    </div>
  );
}
