import { gql } from '@apollo/client';

// ----------------------------------------------------
// QUERIES (Lectura)
// ----------------------------------------------------

/**
 * Operación de lectura (READ) para obtener todos los cargos.
 */
export const GET_ALL_CARGOS = gql`
  query GetAllCargos {
    getAllCargos { # <-- ¡CAMBIO CRUCIAL AQUÍ! Debe llamarse igual que en el schema.ts
      id
      cargo
      especificarcargo # <-- (Recomendado) Usamos minúsculas para coincidir con el schema
    }
  }
`;

// Puedes añadir aquí otras queries específicas si las necesitas (ej. GET_CARGO_BY_ID)

