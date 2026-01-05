import { Character } from "../types/character"

interface CharacterCardProps {
  character: Character
  onClick?: () => void
}

export default function CharacterCard({ character, onClick }: CharacterCardProps) {
  return (
    <div onClick={onClick} className="border p-4 rounded shadow hover:bg-gray-100 cursor-pointer">
      <img src={character.image} alt={character.name} className="w-full h-auto rounded" />
      <h2 className="text-xl font-bold mt-2">{character.name}</h2>
      <p className="text-gray-600">{character.status} - {character.species}</p>
    </div>
  )
}
