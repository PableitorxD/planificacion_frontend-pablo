import React from "react";
// import styles from "../../styles/Modal.module.css";
import styles from "../../styles/Modal.module.css";

import { X } from "lucide-react";

type ModalFormProps = {
  show: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
};

export default function ModalForm({ show, title, onClose, children }: ModalFormProps) {
  if (!show) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.header}>
          <h3>{title}</h3>
          <button className={styles.closeBtn} onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
}
