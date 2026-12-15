import type { Metadata } from "next";
import { LayerHeader } from "../flip-entry";
import { Roulette } from "./roulette";
export const metadata:Metadata={title:{absolute:"Ruleta | Jaroslav Drobek"}};
export default function RoulettePage(){
  return <><LayerHeader back="/vizitka/rub"/><div className="vz-rule"/><Roulette/></>;
}
