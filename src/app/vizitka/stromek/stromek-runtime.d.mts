export function mountStromek(
  host: HTMLElement,
  onBack: (language: "cs" | "en") => void,
  initialLanguage?: "cs" | "en",
  onLanguage?: (language: "cs" | "en") => void,
): {setLanguage(language: "cs" | "en"): void; destroy(): void};
