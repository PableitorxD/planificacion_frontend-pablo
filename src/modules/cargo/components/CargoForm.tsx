import React, { useState, useEffect } from 'react';
import { CREATE_CARGO, UPDATE_CARGO } from '../../../api/mutation_graphql/cargo.graphql'; 
import { GET_ALL_CARGOS } from '../../../api/queries_graphql/cargo.graphql';
import { useMutation } from '@apollo/client';

// Tipos de datos (interfaces... van aquí)
interface Cargo {
    id: string;
    cargo: string;
    especificarcargo: string;
}
interface CargoFormProps {
    cargoToEdit: Cargo | null;
    onEditComplete: () => void;
}
interface FormState {
    cargo: string;
    especificarcargo: string;
}


const CargoForm: React.FC<CargoFormProps> = ({ cargoToEdit, onEditComplete }) => {
    const initialState: FormState = { cargo: '', especificarcargo: '' };
    const [formData, setFormData] = useState<FormState>(initialState);
    
    const isEditing = cargoToEdit !== null;
    
    // ... (Lógica de Mutaciones y useEffect permanece igual) ...
    const [createCargo, { loading: loadingC, error: errorC }] = useMutation(CREATE_CARGO, {
        refetchQueries: [{ query: GET_ALL_CARGOS }],
        onCompleted: () => {
            alert('Cargo creado exitosamente!');
            setFormData(initialState);
        }
    });

    const [updateCargo, { loading: loadingU, error: errorU }] = useMutation(UPDATE_CARGO, {
        refetchQueries: [{ query: GET_ALL_CARGOS }],
        onCompleted: () => {
            alert('Cargo actualizado exitosamente!');
            onEditComplete(); 
        }
    });

    useEffect(() => {
        if (isEditing) {
            setFormData({
                cargo: cargoToEdit!.cargo,
                especificarcargo: cargoToEdit!.especificarcargo
            });
        } else {
            setFormData(initialState); 
        }
    }, [cargoToEdit]); 

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const variables = { 
            cargo: formData.cargo,
            especificarcargo: formData.especificarcargo 
        };

        if (isEditing) {
            updateCargo({ variables: { id: cargoToEdit!.id, ...variables } });
        } else {
            createCargo({ variables });
        }
    };
    
    const loading = loadingC || loadingU;
    const error = errorC || errorU;
    
    return (
        <div> 
            
            {/* Título del formulario */}
            <h3 className="h5 mb-3 border-bottom pb-2">
                {isEditing ? `Editar Cargo: ${cargoToEdit!.cargo}` : 'Registrar Nuevo Cargo'}
            </h3>

            {/* 🚨 Contenedor de Formulario: Usa la cuadrícula de Bootstrap (row) */}
            <form onSubmit={handleSubmit}>
                <div className="row g-3">
                    
                    {/* Input Cargo (Columna 1) */}
                    <div className="col-md-6">
                        <label htmlFor="cargo" className="form-label fw-bold">Cargo *</label>
                        <input
                            type="text"
                            id="cargo"
                            name="cargo"
                            value={formData.cargo}
                            onChange={handleChange}
                            className="form-control" // Clase de Bootstrap para inputs
                            disabled={loading}
                            required
                        />
                    </div>

                    {/* Input Especificar Cargo (Columna 2) */}
                    <div className="col-md-6">
                        <label htmlFor="especificarcargo" className="form-label fw-bold">Especificar Cargo *</label>
                        <input
                            type="text"
                            id="especificarcargo"
                            name="especificarcargo"
                            value={formData.especificarcargo}
                            onChange={handleChange}
                            className="form-control" // Clase de Bootstrap para inputs
                            disabled={loading}
                            required
                        />
                    </div>
                </div>
                
                {error && <p className="text-danger mt-3">Error: {error.message}</p>}
                
                {/* 🚨 Contenedor de Botones (Ocupa la fila completa y se alinea a la derecha) */}
                <div className="col-12 d-flex justify-content-end pt-3 mt-3 border-top">
                    
                    {/* Botón para Cancelar Edición/Creación */}
                    <button
                        type="button"
                        onClick={onEditComplete}
                        className="btn btn-secondary me-2" // Botón secundario y margen derecho
                        disabled={loading}
                    >
                        Cancelar
                    </button>
                    
                    {/* Botón Guardar/Actualizar */}
                    <button
                        type="submit"
                        className="btn btn-primary" // Botón primario y azul
                        disabled={loading}
                    >
                        {loading ? 'Guardando...' : isEditing ? 'Actualizar Cargo' : 'Guardar Cargo'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CargoForm;