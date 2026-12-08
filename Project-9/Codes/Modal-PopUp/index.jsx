import React,{useState} from 'react';
import './styles.css';

export default function ModalPopUpEx() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="page-container">
      <h2>Modal Popup Example</h2>
      <p>Click the button below to open the popup window.</p>
      <button className="open-btn" onClick={() => setIsOpen(true)}>
        Open Modal
      </button>
      {isOpen && (
        <div className="modal-overlay" onClick={() => setIsOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Welcome!</h3>
              <button className="close-icon" onClick={() => setIsOpen(false)}>
                &times;
              </button>
            </div>
            <div className="modal-body">
              <p>This is a clean, custom React modal popup. You can put forms, alerts, or confirmation messages here.</p>
            </div>
            <div className="modal-footer">
              <button className="close-btn" onClick={() => setIsOpen(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
