import { ApiResponse } from "../types/character"

export async function getCharacters(): Promise<ApiResponse> {
  try {
    const response = await fetch("https://rickandmortyapi.com/api/character")
    if (!response.ok) {
      throw new Error("Error fetching characters")
    }
    return await response.json()
  } catch (error) {
    console.error(error)
    return { results: [] }
  }
}


// se mejor la funcion para que no cause problemas con la api
// cambios : Promise<ApiResponse> es para el tipado de retorno
// try catch es para el manejo de errores
// Validación de Respuesta HTTP , Verifica que la respuesta sea exitosa (status 200-299). Si es 404, 500, etc., lanza un error inmediatamente.
