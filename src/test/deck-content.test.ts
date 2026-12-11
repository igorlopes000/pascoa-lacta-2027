import { describe, expect, it } from "vitest";

import { investment, pascoaRows, prePascoaRows } from "@/components/deck/content";
import { slides } from "@/components/deck/slides";

describe("proposal content", () => {
  it("has 10 slides", () => {
    expect(slides).toHaveLength(10);
  });

  it("keeps 7 media rows per module, with a dash for Cross Selling and Carrinho", () => {
    for (const rows of [pascoaRows, prePascoaRows]) {
      expect(rows).toHaveLength(7);
      const dashed = rows.filter((r) => r.share === "—").map((r) => r.tool);
      expect(dashed).toEqual(["Banner Cross Selling", "Banner Carrinho"]);
    }
    expect(pascoaRows.map((r) => r.share)).toEqual(["100%", "25%", "25%", "100%", "—", "—", "25%"]);
    expect(prePascoaRows.map((r) => r.share)).toEqual(["50%", "16%", "16%", "100%", "—", "—", "16%"]);
  });

  it("keeps the three closed packages with GMV and share targets", () => {
    expect(investment.map((r) => r.name)).toEqual(["Páscoa", "Páscoa + Pré-Páscoa", "Pacote Completo"]);
    expect(investment.map((r) => r.value)).toEqual(["R$ 200.000,00", "R$ 300.000,00", "R$ 500.000,00"]);
    expect(investment.map((r) => r.gmv)).toEqual(["R$ 2 MM", "R$ 2,3 MM", "R$ 2,7 MM"]);
    expect(investment.map((r) => r.share)).toEqual(["33%", "35%", "40%"]);
  });
});
