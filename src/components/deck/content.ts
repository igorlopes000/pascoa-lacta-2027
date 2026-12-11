// Fixed proposal content. Copy is literal from the approved brief: do not rewrite values.

export const FOOTER = "Market4U × Lacta — Páscoa 2027";
export const PARTNERSHIP = "Market4U × Lacta";

export type MediaRow = { tool: string; delivery: string; share: string };

export const NO_SHARE = "—";

export const pascoaRows: MediaRow[] = [
  { tool: "Pop Up de Abertura", delivery: "2 slots", share: "100%" },
  { tool: "Banner Home", delivery: "3 slots", share: "25%" },
  { tool: "Banner Compas", delivery: "3 slots", share: "25%" },
  { tool: "Banner Pós Compras", delivery: "1 slot", share: "100%" },
  { tool: "Banner Cross Selling", delivery: "20 produtos", share: NO_SHARE },
  { tool: "Banner Carrinho", delivery: "20 produtos", share: NO_SHARE },
  { tool: "Telas", delivery: "3 slots", share: "25%" },
];

export const prePascoaRows: MediaRow[] = [
  { tool: "Pop Up de Abertura", delivery: "1 slot", share: "50%" },
  { tool: "Banner Home", delivery: "2 slots", share: "16%" },
  { tool: "Banner Compas", delivery: "2 slots", share: "16%" },
  { tool: "Banner Pós Compras", delivery: "1 slot", share: "100%" },
  { tool: "Banner Cross Selling", delivery: "10 produtos", share: NO_SHARE },
  { tool: "Banner Carrinho", delivery: "10 produtos", share: NO_SHARE },
  { tool: "Telas", delivery: "2 slots", share: "16%" },
];

export type Highlight = { value: string; label: string; text?: boolean };

export const lojasHighlights: Highlight[] = [
  { value: "5", label: "Lojas emblemáticas" },
  { value: "360°", label: "Ambientação imersiva" },
  { value: "∞", label: "Pontos instagramáveis" },
];

export const samplingHighlights: Highlight[] = [
  { value: "40", label: "Ativações" },
  { value: "10", label: "PDX" },
  { value: "Sampling", label: "+ promoter", text: true },
];

// Janelas fechadas: Páscoa 08–28/03/2027 (3 semanas), Pré 22/02–07/03/2027 (2 semanas).
export const PRE_WINDOW_SHORT = "22/02 a 07/03/2027";
export const PASCOA_WINDOW_SHORT = "08 a 28/03/2027";
export const FULL_WINDOW_SHORT = "22/02 a 28/03/2027";

export const PRE_WINDOW_LONG = "22 de fevereiro a 07 de março de 2027";
export const PASCOA_WINDOW_LONG = "08 a 28 de março de 2027";
export const FULL_WINDOW_LONG = "22 de fevereiro a 28 de março de 2027";

export type InvestmentTier = {
  name: string;
  window: string;
  value: string;
  gmv: string;
  share: string;
  detail: string;
};

export const investment: InvestmentTier[] = [
  {
    name: "Páscoa",
    window: "08 a 28/03/2027 · 3 semanas",
    value: "R$ 200.000,00",
    gmv: "R$ 2 MM",
    share: "33%",
    detail: "Mídia intensificada na janela da Páscoa.",
  },
  {
    name: "Páscoa + Pré-Páscoa",
    window: "22/02 a 28/03/2027 · 5 semanas",
    value: "R$ 300.000,00",
    gmv: "R$ 2,3 MM",
    share: "35%",
    detail: "Construção em 2 semanas + dominação em 3 semanas.",
  },
  {
    name: "Pacote Completo",
    window: "22/02 a 28/03/2027 · 5 semanas + campo",
    value: "R$ 500.000,00",
    gmv: "R$ 2,7 MM",
    share: "40%",
    detail: "Mídia 5 semanas + Lojas Emblemáticas + Sampling.",
  },
];

export const journey = [
  { n: "01", label: "Entrada no app" },
  { n: "02", label: "Descoberta e escolha" },
  { n: "03", label: "Compra perto da celebração" },
];
