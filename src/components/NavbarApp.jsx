import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

export default function NavbarApp(){
  return (
    <Navbar bg="dark" variant="dark" expand="md">
      <Container>
        <Navbar.Brand as={Link} to="/">Filament Stock</Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link as={Link} to="/crear">Crear</Nav.Link>
          <ThemeToggle/>
        </Nav>
      </Container>
    </Navbar>
  );
}
