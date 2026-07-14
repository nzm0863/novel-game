import Image from "next/image";

interface BackgroundProps{
  background:string;
}

export default function Background({background}:BackgroundProps) {
  return (
    <div className="relative w-full h-screen -z-10">
      <Image
        src={`/bg/${background}.png`}
        alt="background"
        fill
        className="object-cover"
      />
    </div>
  )
}