import { Scenario } from "@/types/scenario";

export const chapter1: Scenario[] = [
  {
    id: "001",
    speaker: "俺",
    text: "本日は晴天なり",
    background: "class",
    character: "midori",
    choices: [{
      text:"おはよう",
      nextId:"002"
    },{
      text:"おはよ-!",
      nextId:"003"
    },{
      text:"おっはよー(^_-)-☆",
      nextId:"004"
    },{
      text:"今日もかわいいね",
      nextId:"005"
    }
    ],
  },
  {
    id: "002",
    speaker: "翠",
    text: "おはよう！",
    background: "class",
    character: "midori",
  },
];