export function mountStromek(
  host: HTMLElement,
  onBack: (language: "cs" | "en") => void,
  initialLanguage?: "cs" | "en",
): {setLanguage(language: "cs" | "en"): void; destroy(): void};
