export type Frequency = [number|null, number][]



export type MelodyResponse = {
  type: 'empty'|'complete';
  name?: string;
  frequency?: [number | null, number][];
  freeStyle?:boolean
}
