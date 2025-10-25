import { gql } from '@apollo/client';

// ----------------------------------------------------
// MUTACIONES (Escritura)
// ----------------------------------------------------

/**
 * Mutación para crear un nuevo Cargo (CREATE).
 */
export const CREATE_CARGO = gql`
  mutation CreateCargo($cargo: String!, $especificarcargo: String!) {
    createCargo(cargo: $cargo, especificarcargo: $especificarcargo) {
      id
      cargo
      especificarcargo
    }
  }
`;

/**
 * Mutación para actualizar un Cargo existente (UPDATE).
 */
export const UPDATE_CARGO = gql`
  mutation UpdateCargo($id: ID!, $cargo: String, $especificarcargo: String) {
    updateCargo(id: $id, cargo: $cargo, especificarcargo: $especificarcargo) {
      id
      cargo
      especificarcargo
    }
  }
`;

/**
 * Mutación para eliminar un Cargo (DELETE).
 */
export const DELETE_CARGO = gql`
  mutation DeleteCargo($id: ID!) {
    deleteCargo(id: $id) # Nota: El backend solo devuelve un Booleano, no un objeto con 'id'.
  }
`;
