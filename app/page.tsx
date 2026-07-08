import BackGround from "@/components/Background";
import SelectButton from "@/components/SelectButton";
import DialogueBox from "@/components/DialogueBox";

export default function GamePage() {
  return (
    <div>
      <BackGround />
      <DialogueBox
      speaker="俺"
      text="本日は晴天なり"/>
      <SelectButton
        choices={[
          "学校へ行く",
          "寄り道する",
          "家に帰る",
          "寝る",
        ]}
      />
    </div>
  )
}