import { useState, useEffect, useCallback } from 'react';
import './Toast.css';

const Toast = ({ message, duration = 2500, onClose }) => {
  const [visible, setVisible] = useState(false);

  const handleClose = useCallback(() => {
    setVisible(false);
    setTimeout(() => {
      if (onClose) onClose();
    }, 400);
  }, [onClose]);

  useEffect(() => {
    if (message) {
      setVisible(true);
      const timer = setTimeout(handleClose, duration);
      return () => clearTimeout(timer);
    }
  }, [message, duration, handleClose]);

  if (!message) return null;

  return (
    <div className={`toast ${visible ? 'show' : ''}`} id="toast">
      {message}
    </div>
  );
};

export default Toast;
