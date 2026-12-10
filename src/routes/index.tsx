import { createFileRoute } from "@tanstack/react-router";
import { useCallback } from "react";
import { z } from "zod";

import { Deck } from "@/components/deck/Deck";
import { slides } from "@/components/deck/slides";

const searchSchema = z.object({
  slide: z.number().int().default(1).catch(1),
});

const title = "Páscoa Lacta 2027 × Market4U";
const description =
  "Proposta comercial Páscoa Lacta 2027 × Market4U: uma celebração mais perto de quem importa.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { slide } = Route.useSearch();
  const navigate = Route.useNavigate();
  const index = Math.min(slides.length - 1, Math.max(0, slide - 1));

  const onChange = useCallback(
    (next: number) => {
      // replace: the URL tracks the current slide without filling the browser history.
      void navigate({ to: ".", search: { slide: next + 1 }, replace: true, resetScroll: false });
    },
    [navigate],
  );

  return <Deck index={index} onChange={onChange} />;
}
