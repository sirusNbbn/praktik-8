import React from 'react';
import { useParams, Link } from 'react-router-dom';

const ProductDetail = () => {
  const { id } = useParams();
  
  return (
    <div className="page product-detail">
      <h1>Detail Produk {id}</h1>
      <div className="product-info">
        <p>Ini adalah halaman detail untuk produk dengan ID: <strong>{id}</strong></p>
        <p>Di aplikasi nyata, data detail akan diambil dari API berdasarkan ID ini.</p>
      </div>
      <div className="product-actions">
        <Link to="/products" className="btn btn-secondary">Kembali ke Products</Link>
      </div>
    </div>
  );
};
export default ProductDetail;