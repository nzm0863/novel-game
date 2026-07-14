"use client"
import { useState } from "react";
import { Scenario } from "@/types/scenario";
import { chapter1 } from "@/data/scenario/chapter1";

import Background from "@/components/Background";
import Character from "@/components/Character";
import DialogueBox from "@/components/DialogueBox";
import SelectButton from "@/components/SelectButton";

export default function GameManager() {
  const [index, changeIndex] = useState<number>(0);
  const current = chapter1[index];
  const ChangeIndex=()=>{
    changeIndex(prev=>prev+1);
  }
  if (!current) {
    return <div>END</div>;
  }
  return (
    <div>
      <Background background={current.background} />

      <Character character={current.character} />

      <DialogueBox
        speaker={current.speaker}
        text={current.text}
        onNext={ChangeIndex}
      />
      

      {current.choices && (
        <SelectButton choices={current.choices} />
      )}
    </div>
  )
}