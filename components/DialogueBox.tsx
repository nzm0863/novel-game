"use client"
import { useState, useEffect } from "react";

type DialogueBoxProps = {
  speaker: string;
  text: string;
  onNext: ()=>void;
}

export default function DialogueBox({
  speaker,
  text,
  onNext
}: DialogueBoxProps) {
  const [visible, setVisible] = useState<boolean>(false);
  const [isHover, setIsHover] = useState<boolean>(false);

  useEffect(() => {
    if (isHover) return;
    const timer = setInterval(() => {
      setVisible((prev) => !prev);
    }, 1000);
    return () => { clearInterval(timer)};
  }, [isHover]);

  return (
    <div className="group absolute bottom-0 w-full h-70 bg-black/60 pt-10 pl-100 text-white cursor-pointer z-10"
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      onClick={onNext}
      >
      <h2 className="text-3xl font-bold">{speaker}</h2>
      <p className="mt-2 text-2xl">{text}</p>
      {(visible || isHover) &&
        <p className="absolute right-20 bottom-6 font-bold text-4xl transition duration-150 group-hover:text-green-300 group-hover:scale-150"
        >▶</p>
      }
    </div>
  )
}