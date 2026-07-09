import Image from "next/image";

export default function BackGround() {
  return (
    <div className="relative w-full h-screen -z-10">
      <Image
        src="/bg/class.png"
        alt="教室"
        fill
        className="object-cover"
      />
    </div>
  )
}