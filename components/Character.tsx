import Image from "next/image";

export default function Character() {
  return (
    <div className="absolute top-10 left-150 z-1">
      <Image
        src="/characters/heroine.png"
        alt="heroine"
        width={500}
        height={500}
        className="object-cover z-1"
      />
    </div>
  )
}