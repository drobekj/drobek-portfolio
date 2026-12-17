export const story = [
  {
    "title": "Co mě potkalo?",
    "items": [
      "Po letech akademické práce jsem dobrovolně opustil školství a vstoupil do komerčního světa.",
      "Vyvíjel jsem matematické modely životního pojištění a podílel se na jejich zavádění do praxe.",
      "Obchodní strategie zaměstnavatele vedla ke zrušení mé pozice bez náhradní nabídky, s akceptovanou kompenzací.",
      "Poslední rok marně hledám nové profesní uplatnění v době, která mění samotnou podstatu odborné práce."
    ]
  },
  {
    "title": "Proč vylučuji návrat do školství?",
    "items": [
      "Účastí v aktuálním vzdělávacím systému na pozici s jakýmkoliv podílem matematické pedagogické činnosti bych akceptoval podíl na neospravedlnitelném, celospolečenském, pokryteckém plýtvání.",
      "Z pohledu matematika, který byl podstatnou část života pod vlivem estetiky výkonnostní optimalizace, je to statický, čím dál ukrutnější podnik …",
      "Připouštím realizovatelnost revoluční nikoliv reformační nápravy vzdělávacího systému. Důvodem je skoková změna potenciálu AI technologií."
    ]
  },
  {
    "title": "V čem je má komerční zkušenost lepší?",
    "items": [
      "Tento podnik je transparentní, protože plýtvání v něm je dobrovolné a deklarované.",
      "Není-li funkční, spravedlivě zaniká.",
      "Je realizován s deklarovaným vědomím takového rizika a přijetím jeho důsledků."
    ]
  }
];

// Keep Czech single-letter prepositions/conjunctions with the following word.
export function bindCzechWords(text: string): string {
  return text.replace(/(?<![\p{L}\p{N}])([aikosuvz]) (?=\S)/giu, "$1\u00a0");
}
