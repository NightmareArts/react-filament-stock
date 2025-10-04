import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import ListPage from './pages/ListPage';
import DetailPage from './pages/DetailPage';
import CreatePage from './pages/CreatePage';
import EditPage from './pages/EditPage';
import NotFound from './pages/NotFound';

export default function Router() {
  return (
    <BrowserRouter>
      <App>
        <Routes>
          <Route path="/" element={<ListPage/>} />
          <Route path="/crear" element={<CreatePage/>} />
          <Route path="/item/:id" element={<DetailPage/>} />
          <Route path="/editar/:id" element={<EditPage/>} />
          <Route path="*" element={<NotFound/>} />
        </Routes>
      </App>
    </BrowserRouter>
  );
}
