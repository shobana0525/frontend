import React, {useEffect, useState} from 'react';
import API from '../api';
import { Link } from 'react-router-dom';

export default function Feed(){
  const [items,setItems] = useState([]);
  const [q,setQ] = useState('');
  const [category,setCategory] = useState('');

  const load = async () => {
    const res = await API.get('/products', { params: { q, category }});
    setItems(res.data);
  };
  useEffect(()=>{ load(); }, []); // initial

  const onSearch = async e => {
    e.preventDefault();
    await load();
  };

  return (
    <div>
      <h2>Products</h2>
      <form onSubmit={onSearch}>
        <input placeholder="Search..." value={q} onChange={e=>setQ(e.target.value)} />
        <select value={category} onChange={e=>setCategory(e.target.value)}>
          <option value="">All</option>
          <option value="clothes">Clothes</option>
          <option value="electronics">Electronics</option>
          <option value="furniture">Furniture</option>
        </select>
        <button>Search</button>
      </form>

      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:12}}>
        {items.map(p => (
          <div key={p._id} style={{border:'1px solid #ddd', padding:12}}>
            <img src={p.imageUrl || 'https://via.placeholder.com/200'} alt={p.title} style={{width:'100%'}}/>
            <h4><Link to={`/product/${p._id}`}>{p.title}</Link></h4>
            <p>Rs. {p.price}</p>
            <p>{p.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
