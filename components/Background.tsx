import Image from "next/image";

export default function BackGround() {
  return (
    <div className="relative w-full h-screen z-">
      <Image
        src="/bg/class.png"
        alt="教室"
        fill
        className="object-cover -z-10"
      />
    </div>
  )
}