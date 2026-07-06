import BackGround from "@/components/Background";
import SelectButton from "@/components/SelectButton";

export default function GamePage() {
  return (
    <div>
      <BackGround />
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