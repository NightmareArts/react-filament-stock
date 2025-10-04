import Container from 'react-bootstrap/Container';
import NavbarApp from './components/NavbarApp';
import FooterApp from './components/FooterApp';

export default function App({children}) {
  return (
    <div className="min-vh-100 d-flex flex-column bg-app">
      <NavbarApp/>
      <Container className="flex-grow-1 py-3">{children}</Container>
      <FooterApp/>
    </div>
  );
}
