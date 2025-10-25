import React, { useState } from 'react';
import CargoForm from '../components/CargoForm';
import CargoList from '../components/CargoList';

// Definición básica para tipar el cargo
interface Cargo {
    id: string;
    cargo: string;
    especificarcargo: string;
}
type EditingCargo = Cargo | null;

const CargoPage: React.FC = () => {
    const [editingCargo, setEditingCargo] = useState<EditingCargo>(null);
    const [isFormVisible, setIsFormVisible] = useState(false);

    const handleEditComplete = () => {
        setEditingCargo(null);
        setIsFormVisible(false);
    };
    
    const handleCreateNew = () => {
        setEditingCargo(null);
        setIsFormVisible(true);
    };
    
    const handleEditStart = (cargo: Cargo) => {
        setEditingCargo(cargo);
        setIsFormVisible(true);
    };

    return (
        <div className="p-3">
            
            <h1 className="h3 mb-4">Gestión de la Entidad Cargo</h1>
            
            {/* Botón de Crear Nuevo Cargo */}
            {!isFormVisible && (
                <div className="mb-4">
                    <button
                        onClick={handleCreateNew}
                        className="btn btn-primary d-flex align-items-center"
                    >
                        {/* Icono SVG (Mantenemos el SVG, ya que Bootstrap no lo incluye) */}
                        <svg className="me-2" style={{width: '20px', height: '20px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                        Crear nuevo Cargo
                    </button>
                </div>
            )}

            {/* Renderizado del Formulario */}
            {isFormVisible && (
                
                <div className="card shadow mb-4 p-4">
                    <CargoForm 
                        cargoToEdit={editingCargo} 
                        onEditComplete={handleEditComplete} 
                    />
                </div>
            )}
            
            {/* Contenedor de la Lista de Cargos */}
            <div className="card shadow p-4">
                <h2 className="h5 mb-3 border-bottom pb-2">Cargos Registrados</h2>
                <CargoList 
                    onEdit={handleEditStart} 
                />
            </div>
        </div>
    );
};

export default CargoPage;