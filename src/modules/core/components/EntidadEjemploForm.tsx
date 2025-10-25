import React, { useState, useEffect } from "react";
import styles from "../../../styles/EntidadPage.module.css";
import btnStyles from "../../../styles/Buttons.module.css";

type EntidadFormProps = {
  initialData?: any | null;
  onSuccess?: () => void;
  onCancel?: () => void;
};

export default function EntidadForm({ initialData, onSuccess, onCancel }: EntidadFormProps) {
  const [formData, setFormData] = useState({
    id: null,
    id_dependiente: "",
    id_alt: "",
    tipo: 1,
    lugar: "",
    nombre: "",
    sigla: "",
    sem_creacion: "",
    ano_creacion: "",
    fecha_creacion: "",
    n_resol_creacion: "",
    id_contable: "",
    sem_fin: "",
    ano_fin: "",
    fecha_baja: "",
    n_resol_baja: "",
    estado: 1,
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...formData,
        ...initialData,
      });
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Formulario enviado:", formData);
    alert("Formulario enviado (sin conexión a backend) ✅");
    onSuccess?.();
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className={styles.twoColumnForm}>
        <div>
          <label className={styles.formLabel}>Entidad Dependiente</label>
          <input
            type="text"
            name="id_dependiente"
            value={formData.id_dependiente}
            onChange={handleChange}
            className={styles.formControl}
          />
        </div>

        <div>
          <label className={styles.formLabel}>ID Alt</label>
          <input
            type="text"
            name="id_alt"
            value={formData.id_alt}
            onChange={handleChange}
            className={styles.formControl}
          />
        </div>

        <div>
          <label className={styles.formLabel}>Tipo *</label>
          <select
            name="tipo"
            value={formData.tipo}
            onChange={handleChange}
            className={styles.formSelect}
          >
            <option value={1}>Facultad</option>
            <option value={2}>Unidad Académica</option>
            <option value={3}>Instituto</option>
          </select>
        </div>

        <div>
          <label className={styles.formLabel}>Lugar</label>
          <input
            type="text"
            name="lugar"
            value={formData.lugar}
            onChange={handleChange}
            className={styles.formControl}
          />
        </div>

        <div>
          <label className={styles.formLabel}>Nombre *</label>
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            className={styles.formControl}
          />
        </div>

        <div>
          <label className={styles.formLabel}>Sigla *</label>
          <input
            type="text"
            name="sigla"
            value={formData.sigla}
            onChange={handleChange}
            className={styles.formControl}
          />
        </div>

        <div>
          <label className={styles.formLabel}>Semestre Creación</label>
          <input
            type="text"
            name="sem_creacion"
            value={formData.sem_creacion}
            onChange={handleChange}
            className={styles.formControl}
          />
        </div>

        <div>
          <label className={styles.formLabel}>Año Creación</label>
          <input
            type="number"
            name="ano_creacion"
            value={formData.ano_creacion}
            onChange={handleChange}
            className={styles.formControl}
          />
        </div>

        <div>
          <label className={styles.formLabel}>Fecha Creación</label>
          <input
            type="date"
            name="fecha_creacion"
            value={formData.fecha_creacion}
            onChange={handleChange}
            className={styles.formControl}
          />
        </div>

        <div>
          <label className={styles.formLabel}>Resolución Creación</label>
          <input
            type="text"
            name="n_resol_creacion"
            value={formData.n_resol_creacion}
            onChange={handleChange}
            className={styles.formControl}
          />
        </div>

        <div>
          <label className={styles.formLabel}>Contabilidad</label>
          <input
            type="text"
            name="id_contable"
            value={formData.id_contable}
            onChange={handleChange}
            className={styles.formControl}
          />
        </div>

        <div>
          <label className={styles.formLabel}>Semestre Finalización</label>
          <input
            type="text"
            name="sem_fin"
            value={formData.sem_fin}
            onChange={handleChange}
            className={styles.formControl}
          />
        </div>

        <div>
          <label className={styles.formLabel}>Año Finalización</label>
          <input
            type="number"
            name="ano_fin"
            value={formData.ano_fin}
            onChange={handleChange}
            className={styles.formControl}
          />
        </div>

        <div>
          <label className={styles.formLabel}>Fecha Baja</label>
          <input
            type="date"
            name="fecha_baja"
            value={formData.fecha_baja}
            onChange={handleChange}
            className={styles.formControl}
          />
        </div>

        <div>
          <label className={styles.formLabel}>Resolución Baja</label>
          <input
            type="text"
            name="n_resol_baja"
            value={formData.n_resol_baja}
            onChange={handleChange}
            className={styles.formControl}
          />
        </div>

        <div>
          <label className={styles.formLabel}>Estado</label>
          <select
            name="estado"
            value={formData.estado}
            onChange={handleChange}
            className={styles.formSelect}
          >
            <option value={1}>Activo</option>
            <option value={0}>Inactivo</option>
          </select>
        </div>

        <div className={btnStyles.buttonRow}>
          <button
            type="button"
            className={btnStyles.btnCancel}
            onClick={onCancel || (() => window.history.back())}
          >
            ✖ Cancelar
          </button>

          <button type="submit" className={btnStyles.btnPrimary}>
            {formData.id ? "Actualizar Entidad" : "Guardar"}
          </button>
        </div>
      </form>
    </div>
  );
}
