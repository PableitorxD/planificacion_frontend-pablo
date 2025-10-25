import React from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { GET_ALL_CARGOS } from '../../../api/queries_graphql/cargo.graphql';
import { DELETE_CARGO } from '../../../api/mutation_graphql/cargo.graphql'; 

// Define la interfaz de la entidad (Cargo)
interface Cargo {
    id: string;
    cargo: string;
    especificarcargo: string;
}

// Define la interfaz de la RESPUESTA de la Query
interface GetCargosData {
    getAllCargos: Cargo[]; 
}

// Definir las Props para Edición
interface CargoListProps {
    onEdit: (cargo: Cargo) => void;
}


const CargoList: React.FC<CargoListProps> = ({ onEdit }) => {
    
    const { loading, error, data } = useQuery<GetCargosData>(GET_ALL_CARGOS);
    const [deleteCargo] = useMutation(DELETE_CARGO, {
        refetchQueries: [{ query: GET_ALL_CARGOS }],
        onCompleted: () => alert("Cargo eliminado exitosamente.")
    });

    
    if (loading) return <p>Cargando Cargos...</p>;
    if (error) return <p className="text-danger">Error al cargar: {error.message}</p>;

    
    const cargos = data?.getAllCargos || []; 
    
    if (cargos.length === 0) {
        return <p className="text-muted fst-italic mt-4">No hay cargos registrados.</p>;
    }

    // Función para manejar la eliminación
    const handleDelete = (id: string, cargoName: string) => {
        if (window.confirm(`¿Estás seguro de eliminar el cargo "${cargoName}" (ID: ${id})?`)) {
            deleteCargo({ variables: { id } });
        }
    };
    
    return (
        <div className="table-responsive">
            {/* 🚨 Clases de Tabla de Bootstrap: table, table-striped, table-hover, border */}
            <table className="table table-striped table-hover table-bordered mb-0">
                <thead className="table-light">
                    <tr>
                        <th className="py-2 px-3">ID</th>
                        <th className="py-2 px-3">Cargo</th>
                        <th className="py-2 px-3">Especificación</th>
                        <th className="py-2 px-3 text-center">Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {cargos.map((c) => (
                        <tr key={c.id}>
                            <td className="py-2 px-3">{c.id}</td>
                            <td className="py-2 px-3">{c.cargo}</td>
                            <td className="py-2 px-3">{c.especificarcargo}</td>
                            
                            <td className="py-2 px-3 text-center">
                                {/* Botón Editar: Usando btn-sm y un icono (puedes reemplazar el SVG) */}
                                <button 
                                    className="btn btn-warning btn-sm me-2"
                                    onClick={() => onEdit(c)}
                                >
                                    Editar
                                </button>
                                
                                {/* Botón Eliminar */}
                                <button 
                                    className="btn btn-danger btn-sm"
                                    onClick={() => handleDelete(c.id, c.cargo)}
                                >
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default CargoList;