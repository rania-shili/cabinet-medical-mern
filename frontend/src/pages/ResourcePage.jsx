import { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import api from '../api';

// Valeur de la base -> valeur acceptée par le champ du formulaire
function toInput(field, value) {
  if (field.type === 'multi') return (value || []).map((v) => v._id);
  if (!value) return '';
  if (field.type === 'date') return value.slice(0, 10);
  if (field.type === 'datetime-local') {
    const d = new Date(value);
    return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  }
  return value._id || value;
}

export default function ResourcePage({ r }) {
  const emptyForm = () => Object.fromEntries(
    r.fields.map((f) => [f.name, f.type === 'multi' ? [] : f.options ? f.options[0] : ''])
  );
  const [items, setItems] = useState([]);
  const [refs, setRefs] = useState({});
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const isAdmin = useSelector((s) => s.auth.user.role === 'admin');
  const canWrite = isAdmin || !r.adminWrite;

  const fail = (err) => setError(err.response?.data?.message || 'Serveur injoignable');

  const load = useCallback(async () => {
    try {
      setItems((await api.get(`/${r.path}`)).data);
      // listes déroulantes
      for (const f of r.fields.filter((x) => x.from)) {
        const res = await api.get(`/${f.from}`);
        setRefs((old) => ({ ...old, [f.from]: res.data }));
      }
    } catch (err) {
      fail(err);
    } finally {
      setLoading(false);
    }
  }, [r]);

  useEffect(() => { load(); }, [load]);

  function reset() {
    setForm(emptyForm());
    setEditId(null);
    setError('');
  }

  async function submit(e) {
    e.preventDefault();
    const data = { ...form };
    // envoie l'heure avec son fuseau (le serveur en ligne est en UTC)
    r.fields.filter((f) => f.type === 'datetime-local')
      .forEach((f) => { data[f.name] = new Date(data[f.name]).toISOString(); });
    try {
      if (editId) await api.put(`/${r.path}/${editId}`, data);
      else await api.post(`/${r.path}`, data);
      reset();
      load();
    } catch (err) {
      fail(err);
    }
  }

  async function remove(id) {
    if (!window.confirm('Supprimer cet élément ?')) return;
    try {
      await api.delete(`/${r.path}/${id}`);
      load();
    } catch (err) {
      fail(err);
    }
  }

  function edit(item) {
    setEditId(item._id);
    setForm(Object.fromEntries(r.fields.map((f) => [f.name, toInput(f, item[f.name])])));
  }

  function renderField(f) {
    const props = {
      value: form[f.name],
      required: f.required,
      onChange: (e) => setForm({
        ...form,
        [f.name]: f.type === 'multi' ? [...e.target.selectedOptions].map((o) => o.value) : e.target.value
      })
    };
    if (f.type !== 'select' && f.type !== 'multi') return <input type={f.type || 'text'} {...props} />;
    return (
      <select multiple={f.type === 'multi'} {...props}>
        {f.type === 'select' && !f.options && <option value="">Choisir</option>}
        {f.options
          ? f.options.map((o) => <option key={o}>{o}</option>)
          : (refs[f.from] || []).map((x) => <option key={x._id} value={x._id}>{f.text(x)}</option>)}
      </select>
    );
  }

  return (
    <>
      <h1>{r.title}</h1>
      {error && <p className="error">{error}</p>}
      {canWrite && (
        <form onSubmit={submit}>
          {r.fields.map((f) => <label key={f.name}>{f.label}{renderField(f)}</label>)}
          <button>{editId ? 'Enregistrer' : 'Ajouter'}</button>
          {editId && <button type="button" onClick={reset}>Annuler</button>}
        </form>
      )}
      {loading ? <p>Chargement...</p> : items.length === 0 ? <p>Aucun élément pour le moment.</p> : (
        <ul>
          {items.map((item) => (
            <li key={item._id}>
              <span>{r.show(item).filter(Boolean).join(' | ')}</span>
              {canWrite && <button onClick={() => edit(item)}>Modifier</button>}
              {isAdmin && <button onClick={() => remove(item._id)}>Supprimer</button>}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
