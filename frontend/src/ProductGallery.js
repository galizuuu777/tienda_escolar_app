import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function ProductGallery() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    // 🔑 Obtener el token guardado al hacer login
    const token = localStorage.getItem('token');

    if (!token) {
      console.error('No hay token, no se pueden cargar productos');
      return;
    }

    axios.get('http://localhost:8000/api/productos/', {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    })
    .then(response => {
      setProductos(response.data);
    })
    .catch(error => {
      console.error('Error al cargar productos:', error.response || error);
    });
  }, []);

  return (
    <div className="banner">
      <h2 className="gallery-title">Catálogo de Productos</h2>

      <div className="gallery">
        {productos.length === 0 && <p>No hay productos</p>}

        {productos.map(product => (
          <div className="card" key={product.id}>
            <h3>{product.nombre}</h3>
            <p><strong>Tipo:</strong> {product.tipo}</p>
            <p><strong>Precio:</strong> {product.precio}</p>
            <p><strong>Valoración:</strong> {product.valoracion}/10</p>
            <p>{product.descripcion}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductGallery;
