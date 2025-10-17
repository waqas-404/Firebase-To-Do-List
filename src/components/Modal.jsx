import { createPortal } from "react-dom";
import { AiOutlineClose } from "react-icons/ai";

function Modal({ onClose, isOpen, children }) {
  if (!isOpen) return null;

  return createPortal(
    <>
      {/* Backdrop (light blur, not full black) */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-white/30 backdrop-blur-md z-40"
      ></div>

      {/* Centered Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50">
        <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 relative">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-gray-600 hover:text-gray-900 text-2xl"
          >
            <AiOutlineClose />
          </button>

          {/* Modal Content */}
          {children}
        </div>
      </div>
    </>,
    document.getElementById("modal-root")
  );
}

export default Modal;
