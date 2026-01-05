'use client'
import { getCharacters } from "@/services/api"
import CharacterCard from "@/components/CharacterCard" // Corregido import
import { useEffect, useState } from "react"
import { Character } from "@/types/character"

export default function Home() {
  const [characters, setCharacters] = useState<Character[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        const data = await getCharacters()
        if (data.results) {
          setCharacters(data.results)
        }
      } catch (error) {
        console.error("Error loading characters:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) return <div className="p-8 text-center">Cargando personajes...</div>

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Personajes de Rick and Morty</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {characters.map((char) => (
          <CharacterCard
            key={char.id}
            character={char}
          />
        ))}
      </div>
    </div>
  )
}


// se refotmo el archivo para que no cause problemas con la api
// cambios :
// 1. se eliminaron los tipos de datos que no se usaban
// 2. se cambio el useEffect para que no causara problemas con la api
// 3. se importo el CharacterCard correctamente y character.ts para el tipado