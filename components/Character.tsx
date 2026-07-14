import Image from "next/image";

interface CharacterProps{
  character:string;
}

export default function Character({character}:CharacterProps) {
  return (
    <div className="absolute top-10 left-150 z-1">
      <Image
        src={`/character/${character}.png`}
        alt="heroine"
        width={500}
        height={500}
        className="object-cover z-1"
      />
    </div>
  )
}