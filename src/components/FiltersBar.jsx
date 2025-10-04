import { Form, Row, Col } from 'react-bootstrap';

const TIPOS = ['PLA','PETG','ABS','TPU','ASA','Nylon'];
export default function FiltersBar({search, setSearch, tipo, setTipo, sortBy, setSortBy, dir, setDir}){
  return (
    <Form className="mb-3">
      <Row className="g-2">
        <Col md={4}><Form.Control placeholder="Buscar por nombre o marca" value={search} onChange={e=>setSearch(e.target.value)} /></Col>
        <Col md={3}>
          <Form.Select value={tipo} onChange={e=>setTipo(e.target.value)}>
            <option value="">Todos los tipos</option>
            {TIPOS.map(t => <option key={t} value={t}>{t}</option>)}
          </Form.Select>
        </Col>
        <Col md={3}>
          <Form.Select value={sortBy} onChange={e=>setSortBy(e.target.value)}>
            <option value="pesoRestante">Ordenar por peso restante</option>
            <option value="nombre">Ordenar por nombre</option>
          </Form.Select>
        </Col>
        <Col md={2}>
          <Form.Select value={dir} onChange={e=>setDir(e.target.value)}>
            <option value="desc">Desc</option>
            <option value="asc">Asc</option>
          </Form.Select>
        </Col>
      </Row>
    </Form>
  );
}
