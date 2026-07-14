export interface Scenario {
  id: string;

  speaker: string;
  text: string;

  background: string;
  character: string;

  next?: string;

  choices?: Choice[];
}

export interface Choice{
    text:string;
    nextId:string;
}