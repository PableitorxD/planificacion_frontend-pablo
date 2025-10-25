import React from "react";
import Button from "../../../components/common/Button";
import styles from "../../../styles/EntidadPage.module.css";

type Entidad = {
  id: number;
  nombre: string;
  sigla: string;
  tipo: string;
  lugar: string;
  estado: number;
};

type EntidadListProps = {
  entidades?: Entidad[]; // 🔹 Lista opcional pasada por props
  onEdit: (entidad: Entidad) => void;
};

export default function EntidadList({ entidades = [], onEdit }: EntidadListProps) {
  // 🔸 Si no se pasan datos, mostramos algunos de ejemplo
  const entidadesMock =
    entidades.length > 0
      ? entidades
      : [
          {
            id: 1,
            nombre: "Facultad de Ingeniería",
            sigla: "FI",
            tipo: "Facultad",
            lugar: "Campus Central",
            estado: 1,
          },
          {
            id: 2,
            nombre: "Unidad de Postgrado",
            sigla: "UPG",
            tipo: "Unidad Académica",
            lugar: "Bloque 45",
            estado: 1,
          },
          {
            id: 3,
            nombre: "Instituto de Tecnología",
            sigla: "ITEC",
            tipo: "Instituto",
            lugar: "Laboratorio Sur",
            estado: 0,
          },
        ];

  return (
    <div>
      <h5 className={styles.sectionTitle}>Entidades Registradas</h5>
      <hr className={styles.titleDivider} />

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Sigla</th>
              <th>Tipo</th>
              <th>Lugar</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {entidadesMock.map((ent) => (
              <tr key={ent.id}>
                <td>{ent.nombre}</td>
                <td>{ent.sigla}</td>
                <td>{ent.tipo}</td>
                <td>{ent.lugar}</td>
                <td>{ent.estado === 1 ? "Activo" : "Inactivo"}</td>

                <td style={{ display: "flex", justifyContent: "center", gap: "8px" }}>
                  {/* Botón Editar */}
                  <Button
                    text=""
                    icon="edit"
                    variant="secondary"
                    onClick={() => onEdit(ent)}
                  />

                  {/* Botón Eliminar */}
                  <Button
                    text=""
                    icon="delete"
                    variant="danger"
                    onClick={() => console.log("Eliminar entidad:", ent.id)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
