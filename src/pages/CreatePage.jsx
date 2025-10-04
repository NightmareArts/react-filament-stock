import { useForm } from 'react-hook-form';
import { createItem } from '../api/firestore';
import { useNavigate } from 'react-router-dom';
import { Form, Button } from 'react-bootstrap';

const tipos = ['PLA','PETG','ABS','TPU','ASA','Nylon'];

export default function CreatePage(){
  const nav = useNavigate();
  const { register, handleSubmit, formState:{ errors }, watch, setError } = useForm({
    defaultValues: { nombre:'', tipo:'PLA', marca:'', color:'Negro', pesoInicial:1000, pesoRestante:1000, tempMin:200, tempMax:220, diametro:1.75, imagenUrl:'' }
  });

  const onSubmit = async (data)=>{
    if(Number(data.pesoRestante) > Number(data.pesoInicial)){
      setError('pesoRestante',{message:'No puede exceder peso inicial'});
      return;
    }
    const now = new Date();
    await createItem({ 
      ...data,
      pesoInicial: Number(data.pesoInicial),
      pesoRestante: Number(data.pesoRestante),
      tempMin: data.tempMin?Number(data.tempMin):null,
      tempMax: data.tempMax?Number(data.tempMax):null,
      diametro: data.diametro?Number(data.diametro):null,
      createdAt: now, updatedAt: now
    });
    nav('/');
  };

  const rules = {
    nombre: { required:'Requerido', minLength:{value:2,message:'Mínimo 2'}, maxLength:{value:60,message:'Máximo 60'} },
    tipo: { required:'Requerido' },
    marca: { required:'Requerido' },
    color: { required:'Requerido' },
    pesoInicial: { required:'Requerido', min:{value:1,message:'> 0'} },
    pesoRestante: { required:'Requerido', min:{value:0,message:'≥ 0'} },
    tempMin: { validate: (v)=> !v || !isNaN(v) || 'Debe ser número' },
    tempMax: { validate: (v)=> {
      if(!v) return true;
      const min = Number(watch('tempMin'));
      return Number(v) >= min || 'Debe ser ≥ temp mín.';
    }},
    imagenUrl: { validate: (v)=> !v || v.startsWith('http') || 'URL inválida' }
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)} className="mx-auto" style={{maxWidth: 720}}>
      <h2>Crear filamento</h2>

      <Form.Group className="mb-3">
        <Form.Label>Nombre</Form.Label>
        <Form.Control {...register('nombre', rules.nombre)} />
        {errors.nombre && <div className="form-text error">{errors.nombre.message}</div>}
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Tipo de material</Form.Label>
        <Form.Select {...register('tipo', rules.tipo)}>
          {tipos.map(t=><option key={t} value={t}>{t}</option>)}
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

      <Button type="submit" variant="dark">Guardar</Button>
    </Form>
  );
}
