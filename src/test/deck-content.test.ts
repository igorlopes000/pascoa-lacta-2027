import { describe, expect, it } from "vitest";

import { investment, pascoaRows, prePascoaRows, results } from "@/components/deck/content";
import { slides } from "@/components/deck/slides";

describe("proposal content", () => {
  it("has 11 slides", () => {
    expect(slides).toHaveLength(11);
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

  it("marks only Páscoa as mandatory and keeps the investment values", () => {
    expect(investment.filter((r) => r.mandatory).map((r) => r.name)).toEqual(["Páscoa"]);
    expect(investment.map((r) => r.value)).toEqual([
      "R$ 200.000,00",
      "R$ 100.000,00",
      "R$ 70.000,00",
      "R$ 30.000,00 + samplings",
    ]);
  });

  it("keeps the four expected results", () => {
    expect(results.map((r) => r.value)).toEqual(["R$ 2,6 milhões", "300.000", "150.000", "31%"]);
  });
});
