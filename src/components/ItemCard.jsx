import { Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function ItemCard({item}){
  const pct = Math.round((item.pesoRestante / item.pesoInicial) * 100);
  return (
    <Card className="h-100 shadow-sm">
      {item.imagenUrl && <Card.Img variant="top" src={item.imagenUrl} alt={item.nombre}/>}
      <Card.Body>
        <Card.Title className="d-flex justify-content-between align-items-start">
          <span>{item.nombre}</span>
          <Badge bg={pct>50?'success':pct>20?'warning':'danger'}>{pct}%</Badge>
        </Card.Title>
        <Card.Text className="mb-2">
          <strong>{item.marca}</strong> · {item.color} · {item.tipo}<br/>
          {item.pesoRestante}g / {item.pesoInicial}g
        </Card.Text>
        <div className="d-flex gap-2">
          <Button as={Link} to={`/item/${item.id}`} size="sm" variant="outline-secondary">Ver</Button>
          <Button as={Link} to={`/editar/${item.id}`} size="sm" variant="outline-primary">Editar</Button>
        </div>
      </Card.Body>
    </Card>
  );
}
