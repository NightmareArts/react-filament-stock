import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { getById, updateItem } from '../api/firestore';
import { Form, Button, Spinner } from 'react-bootstrap';
import SaveModal from '../components/SaveModal';
import { toastError, toastSuccess } from '../components/ToastStack';

const tipos = ['PLA', 'PETG', 'ABS', 'TPU', 'ASA', 'Nylon'];

export default function EditPage() {
  const { id } = useParams();
  const nav = useNavigate();
  const [loading, setLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [current, setCurrent] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    reset,
    watch,
    setError,
  } = useForm();

  useEffect(() => {
    (async () => {
      try {
        const doc = await getById(id);
        if (!doc) {
          toastError('El elemento no existe');
          nav('/');
          return;
        }
        setCurrent(doc);
        reset({
          nombre: doc.nombre ?? '',
          tipo: doc.tipo ?? 'PLA',
          marca: doc.marca ?? '',
          color: doc.color ?? 'Negro',
          pesoInicial: doc.pesoInicial ?? 1000,
          pesoRestante: doc.pesoRestante ?? 0,
          tempMin: doc.tempMin ?? '',
          tempMax: doc.tempMax ?? '',
          diametro: doc.diametro ?? 1.75,
          imagenUrl: doc.imagenUrl ?? '',
        });
      } catch (e) {
        console.error(e);
        toastError('No se pudo cargar el elemento');
        nav('/');
      } finally {
        setLoading(false);
      }
    })();
  }, [id, nav, reset]);

  const rules = {
    nombre: { required: 'Requerido', minLength: { value: 2, message: 'Mínimo 2' }, maxLength: { value: 60, message: 'Máximo 60' } },
    tipo: { required: 'Requerido' },
    marca: { required: 'Requerido' },
    color: { required: 'Requerido' },
    pesoInicial: { required: 'Requerido', min: { value: 1, message: '> 0' } },
    pesoRestante: { required: 'Requerido', min: { value: 0, message: '≥ 0' } },
    tempMin: { validate: (v) => !v || !isNaN(v) || 'Debe ser número' },
    tempMax: {
      validate: (v) => {
        if (!v) return true;
        const min = Number(watch('tempMin'));
        return Number(v) >= min || 'Debe ser ≥ temp mín.';
      },
    },
    imagenUrl: { validate: (v) => !v || v.startsWith('http') || 'URL inválida' },
  };

  const doUpdate = async (data) => {
    try {
      await updateItem(id, {
        ...data,
        pesoInicial: Number(data.pesoInicial),
        pesoRestante: Number(data.pesoRestante),
        tempMin: data.tempMin ? Number(data.tempMin) : null,
        tempMax: data.tempMax ? Number(data.tempMax) : null,
        diametro: data.diametro ? Number(data.diametro) : null,
        updatedAt: new Date(),
      });
      toastSuccess('Cambios guardados');
      nav(`/item/${id}`);
    } catch (e) {
      console.error(e);
      toastError('No se pudo actualizar');
    }
  };

  const onSubmit = (data) => {
    if (Number(data.pesoRestante) > Number(data.pesoInicial)) {
      setError('pesoRestante', { message: 'No puede exceder peso inicial' });
      return;
    }
    setShowConfirm(true);
  };

  if (loading) {
    return (
      <div className="d-flex align-items-center justify-content-center" style={{ minHeight: 240 }}>
        <Spinner animation="border" />
      </div>
    );
  }

  if (!current) return null;

  return (
    <Form onSubmit={handleSubmit(onSubmit)} className="mx-auto" style={{ maxWidth: 720 }}>
      <h2>Editar filamento</h2>

      <Form.Group className="mb-3">
        <Form.Label>Nombre</Form.Label>
        <Form.Control {...register('nombre', rules.nombre)} />
        {errors.nombre && <div className="form-text error">{errors.nombre.message}</div>}
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Tipo de material</Form.Label>
        <Form.Select {...register('tipo', rules.tipo)}>
          {tipos.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </Form.Select>
        {errors.tipo && <div className="form-text error">{errors.tipo.message}</div>}
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Marca</Form.Label>
        <Form.Control {...register('marca', rules.marca)} />
        {errors.marca && <div className="form-text error">{errors.marca.message}</div>}
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Color</Form.Label>
        <Form.Control {...register('color', rules.color)} />
        {errors.color && <div className="form-text error">{errors.color.message}</div>}
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Peso inicial (g)</Form.Label>
        <Form.Control type="number" {...register('pesoInicial', rules.pesoInicial)} />
        {errors.pesoInicial && <div className="form-text error">{errors.pesoInicial.message}</div>}
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Peso restante (g)</Form.Label>
        <Form.Control type="number" {...register('pesoRestante', rules.pesoRestante)} />
        {errors.pesoRestante && <div className="form-text error">{errors.pesoRestante.message}</div>}
      </Form.Group>

      <div className="row">
        <div className="col-md-4">
          <Form.Group className="mb-3">
            <Form.Label>Temp. mín. (°C)</Form.Label>
            <Form.Control type="number" {...register('tempMin', rules.tempMin)} />
            {errors.tempMin && <div className="form-text error">{errors.tempMin.message}</div>}
          </Form.Group>
        </div>
        <div className="col-md-4">
          <Form.Group className="mb-3">
            <Form.Label>Temp. máx. (°C)</Form.Label>
            <Form.Control type="number" {...register('tempMax', rules.tempMax)} />
            {errors.tempMax && <div className="form-text error">{errors.tempMax.message}</div>}
          </Form.Group>
        </div>
        <div className="col-md-4">
          <Form.Group className="mb-3">
            <Form.Label>Diámetro (mm)</Form.Label>
            <Form.Control type="number" step="0.01" {...register('diametro')} />
          </Form.Group>
        </div>
      </div>

      <Form.Group className="mb-4">
        <Form.Label>Imagen URL</Form.Label>
        <Form.Control placeholder="https://..." {...register('imagenUrl', rules.imagenUrl)} />
        {errors.imagenUrl && <div className="form-text error">{errors.imagenUrl.message}</div>}
      </Form.Group>

      <div className="d-flex gap-2">
        <Button type="submit" variant="dark" disabled={!isDirty}>
          Guardar
        </Button>
        <Button as={Link} to={`/item/${id}`} variant="outline-secondary">
          Cancelar
        </Button>
      </div>

      <SaveModal
        show={showConfirm}
        onHide={() => setShowConfirm(false)}
        onConfirm={async () => {
          setShowConfirm(false);
          await doUpdate({
            nombre: watch('nombre'),
            tipo: watch('tipo'),
            marca: watch('marca'),
            color: watch('color'),
            pesoInicial: watch('pesoInicial'),
            pesoRestante: watch('pesoRestante'),
            tempMin: watch('tempMin'),
            tempMax: watch('tempMax'),
            diametro: watch('diametro'),
            imagenUrl: watch('imagenUrl'),
          });
        }}
        title="Guardar cambios"
        body="¿Deseas guardar los cambios realizados?"
      />
    </Form>
  );
}
