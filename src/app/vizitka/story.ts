export const story = [
  {
    "title": "Co mě potkalo?",
    "items": [
      "Po letech akademické práce jsem vstoupil do komerčního světa.",
      "Vstřebal jsem problematiku životního pojištění, vývoj a implementaci matematických modelů.",
      "Po zrušení mé pozice jsem nenašel odpovídající náhradu.",
      "Pro rozšíření svého pracovního potenciálu jsem strávil rok 2026 vzděláváním v oblastech DS, ML a AI."
    ]
  },
  {
    "title": "Jak funguji?",
    "items": [
      "Můj mozek uvolňuje plnou operační paměť v ostrém, nikoliv v testovacím režimu.",
      "Nevybírám si problémy podle nástrojů, které ovládám. Nástroje si osvojuji podle povahy problému.",
      "Dokážu neurčitě formulovanou potřebu transformovat na exaktní zadání a matematicky uchopitelný problém.",
      "Mé profesní ambice cílí na odbornost, nikoliv hierarchii. Jsem sporťák – optimalizace mého výkonu vyžaduje odpovídající zázemí.",
      "Týmová práce není mou probuzenou dispozicí. Rozhodnutí a zodpovědnost beru především na sebe.",
      "Přesto jsem srdcařem týmu, jehož dres obléknu. Za důvěru odevzdávám loajalitu."
    ]
  }
];

// Keep Czech single-letter prepositions/conjunctions with the following word.
export function bindCzechWords(text: string): string {
  return text.replace(/(?<![\p{L}\p{N}])([aikosuvz]) (?=\S)/giu, "$1\u00a0");
}
