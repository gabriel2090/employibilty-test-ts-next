export interface Character {
    id: number
    name: string
    status: string
    species: string
    image: string
    location?: {
        name: string
    }
}

export interface ApiResponse {
    results: Character[]
}


// se agrego un interface para los datos de la api
// algo sutil pero que representa un gran cambio en el codigo 