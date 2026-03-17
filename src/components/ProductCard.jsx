import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import ConfirmModal from './ConfirmModal';
import './ProductCard.css';

const ProductCard = ({ product, index, onToast }) => {
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);

  const handleAdd = () => {
    setShowModal(true);
  };

  const confirmAdd = () => {
    dispatch(addToCart(product));
    setShowModal(false);
    if (onToast) onToast(`${product.name} agregado al carrito! 🍔`);
  };

  return (
    <>
      <div className="product-card" style={{ animationDelay: `${index * 0.08}s` }}>
        <div className="product-card__image">
          {product.image ? (
            <img src={product.image} alt={product.name} className="product-card__img" />
          ) : (
            <span className="product-card__image-placeholder">🍔</span>
          )}
        </div>
        <div className="product-card__info">
          <span className="product-card__category-tag">{product.category}</span>
          <h3 className="product-card__name">{product.name}</h3>
          <p className="product-card__description">{product.description}</p>
          <p className="product-card__price-text">${product.price.toLocaleString('es-AR')}</p>
          <button className="product-card__add-btn" onClick={handleAdd}>
            Agregar al carrito 🛒
          </button>
        </div>
      </div>

      {showModal && (
        <ConfirmModal
          message={`¿Agregar "${product.name}" al carrito?`}
          onConfirm={confirmAdd}
          onCancel={() => setShowModal(false)}
        />
      )}
    </>
  );
};

export default ProductCard;
