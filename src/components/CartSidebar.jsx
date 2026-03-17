import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectCartItems,
  selectCartTotal,
  removeFromCart,
  updateQuantity,
  clearCart,
  checkout,
} from '../store/cartSlice';
import ConfirmModal from './ConfirmModal';
import './CartSidebar.css';

const CartSidebar = ({ isOpen, onClose, onToast }) => {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();

  const [modal, setModal] = useState(null);

  const handleRemove = (item) => {
    setModal({
      message: `¿Eliminar "${item.name}" del carrito?`,
      onConfirm: () => {
        dispatch(removeFromCart(item.id));
        setModal(null);
        if (onToast) onToast(`${item.name} eliminado del carrito 🗑️`);
      },
    });
  };

  const handleClear = () => {
    setModal({
      message: '¿Estás seguro de vaciar el carrito?',
      onConfirm: () => {
        dispatch(clearCart());
        setModal(null);
        if (onToast) onToast('Carrito vaciado 🗑️');
      },
    });
  };

  const handleCheckout = () => {
    if (items.length === 0) {
      if (onToast) onToast('Tu carrito está vacío 🛒');
      return;
    }
    setModal({
      message: '¿Confirmar la compra?',
      onConfirm: () => {
        dispatch(checkout());
        setModal(null);
        onClose();
        if (onToast) onToast('¡Pedido realizado con éxito! 🎉 Gracias por tu compra 😊');
      },
    });
  };

  const handleQuantity = (id, change) => {
    dispatch(updateQuantity({ id, change }));
  };

  return (
    <>
      <div
        className={`cart-overlay ${isOpen ? 'show' : ''}`}
        onClick={onClose}
      />
      <aside className={`cart-sidebar ${isOpen ? 'show' : ''}`}>
        <div className="cart__header">
          <h3>Tu Carrito</h3>
          <button className="cart__close" onClick={onClose} aria-label="Cerrar carrito">
            &times;
          </button>
        </div>

        <div className="cart__items">
          {items.map((item) => (
            <div className="cart-item" key={item.id}>
              <div className="cart-item__image">
                {item.image ? (
                  <img src={item.image} alt={item.name} />
                ) : (
                  '🍔'
                )}
              </div>
              <div className="cart-item__details">
                <p className="cart-item__name">{item.name}</p>
                <p className="cart-item__price">
                  ${(item.price * item.quantity).toLocaleString('es-AR')}
                </p>
              </div>
              <div className="cart-item__controls">
                <button
                  className="cart-item__qty-btn"
                  onClick={() => handleQuantity(item.id, -1)}
                >
                  −
                </button>
                <span className="cart-item__qty">{item.quantity}</span>
                <button
                  className="cart-item__qty-btn"
                  onClick={() => handleQuantity(item.id, 1)}
                >
                  +
                </button>
                <button
                  className="cart-item__delete-btn"
                  onClick={() => handleRemove(item)}
                  aria-label="Eliminar producto"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>

        {items.length === 0 && (
          <div className="cart__empty show">
            <span>🛒</span>
            <p>Tu carrito está vacío</p>
          </div>
        )}

        {items.length > 0 && (
          <div className="cart__footer show">
            <div className="cart__total">
              <span>Total:</span>
              <span>${total.toLocaleString('es-AR')}</span>
            </div>
            <button className="cart__clear-btn" onClick={handleClear}>
              Vaciar Carrito
            </button>
            <button className="cart__checkout-btn" onClick={handleCheckout}>
              Finalizar Pedido
            </button>
          </div>
        )}
      </aside>

      {modal && (
        <ConfirmModal
          message={modal.message}
          onConfirm={modal.onConfirm}
          onCancel={() => setModal(null)}
        />
      )}
    </>
  );
};

export default CartSidebar;
