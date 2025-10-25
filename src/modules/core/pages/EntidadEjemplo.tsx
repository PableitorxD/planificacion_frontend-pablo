
import { useState } from "react";
import EntidadForm from "../components/EntidadEjemploForm";
import EntidadList from "../components/EntidadEjemploList";
import Button from "../../../components/common/Button";
import ModalForm from "../../../components/common/Modal";
import styles from "../../../styles/EntidadPage.module.css";

export default function EntidadPage() {
  const [showModal, setShowModal] = useState(false);
  const [editingData, setEditingData] = useState<any | null>(null);

  // Crear nueva entidad
  const handleCreate = () => {
    setEditingData(null);
    setShowModal(true);
  };

  // Editar entidad existente
  const handleEdit = (entidad: any) => {
    setEditingData(entidad);
    setShowModal(true);
  };

  // Cerrar modal
  const handleCloseModal = () => {
    setEditingData(null);
    setShowModal(false);
  };

  return (
    <div className={styles.formContainer}>
      <h1 className={styles.title}>Gestión de Entidades Académicas</h1>

      {/* Botón principal */}
      <div className={styles.centerBtn}>
        <Button
          text="Crear nueva entidad"
          icon="add"
          variant="primary"
          onClick={handleCreate}
        />
      </div>

      {/* Tabla de entidades */}
      <div className={styles.panel}>
        <EntidadList onEdit={handleEdit} />
      </div>

      {/* Modal con el formulario */}
      <ModalForm
        show={showModal}
        title={editingData ? "Editar Entidad Académica" : "Registrar Nueva Entidad Académica"}
        onClose={handleCloseModal}
      >
        <EntidadForm
          initialData={editingData}
          onSuccess={handleCloseModal}
          onCancel={handleCloseModal}
        />
      </ModalForm>
    </div>
  );
}
