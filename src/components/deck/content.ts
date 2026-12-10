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

export type InvestmentRow = { name: string; value: string; mandatory: boolean };

export const investment: InvestmentRow[] = [
  { name: "Páscoa", value: "R$ 200.000,00", mandatory: true },
  { name: "Pré-Páscoa", value: "R$ 100.000,00", mandatory: false },
  { name: "Lojas Emblemáticas", value: "R$ 70.000,00", mandatory: false },
  { name: "Sampling", value: "R$ 30.000,00 + samplings", mandatory: false },
];

export const results: Highlight[] = [
  { value: "R$ 2,6 milhões", label: "GMV" },
  { value: "300.000", label: "Transações" },
  { value: "150.000", label: "Clientes distintos" },
  { value: "31%", label: "Market share em valor" },
];

export const journey = [
  { n: "01", label: "Entrada no app" },
  { n: "02", label: "Descoberta e escolha" },
  { n: "03", label: "Compra perto da celebração" },
];
