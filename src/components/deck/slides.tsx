import type { ReactNode } from "react";

import img01 from "@/assets/lacta_pascoa_2027_slide_01.jpg.asset.json";
import img02 from "@/assets/lacta_pascoa_2027_slide_02.jpg.asset.json";
import img03 from "@/assets/lacta_pascoa_2027_slide_03.jpg.asset.json";
import img04 from "@/assets/lacta_pascoa_2027_slide_04.jpg.asset.json";
import img05 from "@/assets/lacta_pascoa_2027_slide_05.jpg.asset.json";
import img06 from "@/assets/lacta_pascoa_2027_slide_06.jpg.asset.json";
import img07 from "@/assets/lacta_pascoa_2027_slide_07.jpg.asset.json";
import img08 from "@/assets/lacta_pascoa_2027_slide_08.jpg.asset.json";
import img09 from "@/assets/lacta_pascoa_2027_slide_09.jpg.asset.json";
import img10 from "@/assets/lacta_pascoa_2027_slide_10.jpg.asset.json";
import img11 from "@/assets/lacta_pascoa_2027_slide_11.jpg.asset.json";

import {
  NO_SHARE,
  PARTNERSHIP,
  investment,
  journey,
  lojasHighlights,
  pascoaRows,
  prePascoaRows,
  results,
  samplingHighlights,
  type Highlight,
  type MediaRow,
} from "./content";

export type SlideDef = {
  id: string;
  label: string;
  image: string;
  side: "left" | "center";
  Content: () => ReactNode;
};

const surface = "rounded-2xl border border-creme/15 bg-cacau/60";

function Header({
  eyebrow,
  title,
  sub,
  subGold = false,
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  subGold?: boolean;
}) {
  return (
    <header>
      {eyebrow ? <p className="t-kicker mb-3 text-dourado">{eyebrow}</p> : null}
      <h1 className="t-title text-creme">{title}</h1>
      {sub ? (
        <p
          className={
            subGold
              ? "t-sub mt-3 font-display font-extrabold text-dourado"
              : "t-sub mt-3 text-creme/85"
          }
        >
          {sub}
        </p>
      ) : null}
    </header>
  );
}

function Cover() {
  return (
    <div className="flex flex-1 flex-col justify-center desk:max-w-[56%]">
      <h1 className="t-title-lg text-creme">Páscoa Lacta 2027</h1>
      <p className="t-sub mt-5 text-creme/90">Uma celebração mais perto de quem importa.</p>
      <div className="mt-8 h-px w-24 bg-dourado" aria-hidden="true" />
      <p className="t-kicker mt-5 text-dourado">{PARTNERSHIP}</p>
    </div>
  );
}

function Phase({
  name,
  date,
  message,
  strong = false,
}: {
  name: string;
  date: string;
  message: string;
  strong?: boolean;
}) {
  return (
    <li
      className={
        strong
          ? "rounded-2xl border-2 border-dourado bg-roxo/70 p-4 shadow-[0_0_3rem_-0.5rem_var(--dourado)] desk:p-3"
          : `${surface} p-4 desk:p-3`
      }
    >
      <p className={strong ? "t-kicker text-ambar" : "t-kicker text-creme/80"}>{name}</p>
      <div
        aria-hidden="true"
        className={
          strong
            ? "mt-3 h-2 rounded-full bg-linear-to-r from-dourado to-ambar"
            : "mt-3 h-2 rounded-full bg-creme/30"
        }
      />
      <p className="t-sub mt-4 font-display font-extrabold whitespace-nowrap text-dourado tabular-nums">
        {date}
      </p>
      <p className="t-body mt-2 text-creme/90">{message}</p>
    </li>
  );
}

function Timeline() {
  return (
    <div className="flex flex-1 flex-col">
      <Header title="Uma Páscoa que começa antes" sub="Da descoberta à semana da celebração." />
      <div className="flex flex-1 flex-col justify-center">
        {/* Columns are proportional to duration: 21 days and 7 days. */}
        <ol className="mt-8 grid gap-4 desk:mt-0 desk:grid-cols-[3fr_1fr] desk:gap-3">
          <Phase
            name="Pré-Páscoa"
            date="01 a 21/03/2027"
            message="Presença ao longo de três semanas"
          />
          <Phase
            strong
            name="Páscoa"
            date="22 a 28/03/2027"
            message="Mídia intensificada na semana da celebração"
          />
        </ol>
      </div>
    </div>
  );
}

function Thesis() {
  return (
    <div className="flex flex-1 flex-col justify-center">
      <div className="desk:max-w-[62%]">
        <Header title="A Páscoa mora perto" />
        <p className="t-body mt-5 text-creme/90">
          O Market4U coloca o chocolate no caminho do shopper, da entrada no app ao momento da
          compra.
        </p>
      </div>
      <ol className="mt-8 grid gap-3 desk:mt-10 desk:max-w-[74%] desk:grid-cols-3">
        {journey.map((step) => (
          <li key={step.n} className={`${surface} flex items-baseline gap-4 p-4 desk:block`}>
            <p className="t-num text-dourado">{step.n}</p>
            <p className="t-body text-creme desk:mt-2">{step.label}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Share({ value }: { value: string }) {
  return value === NO_SHARE ? (
    <span className="text-creme/70">{NO_SHARE}</span>
  ) : (
    <span className="font-display font-extrabold text-dourado">{value}</span>
  );
}

function MediaModule({ title, period, rows }: { title: string; period: string; rows: MediaRow[] }) {
  return (
    <div className="flex flex-1 flex-col justify-center">
      <Header title={title} sub={period} subGold />

      {/* Desktop / projector: table */}
      <div className={`${surface} mt-6 hidden w-[70%] overflow-hidden desk:block`}>
        <table className="t-table w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-creme/20 text-creme/75">
              <th scope="col" className="px-4 py-2 font-semibold">
                Ferramenta
              </th>
              <th scope="col" className="px-4 py-2 font-semibold">
                Entrega
              </th>
              <th scope="col" className="px-4 py-2 text-right font-semibold">
                Participação do inventário
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.tool} className="border-b border-creme/10 last:border-b-0">
                <th scope="row" className="px-4 py-2 font-normal text-creme">
                  {row.tool}
                </th>
                <td className="px-4 py-2 font-semibold text-creme">{row.delivery}</td>
                <td className="px-4 py-2 text-right">
                  <Share value={row.share} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Phones: one card per row */}
      <ul className="mt-6 grid gap-3 desk:hidden">
        {rows.map((row) => (
          <li key={row.tool} className={`${surface} p-4`}>
            <dl className="t-table grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5">
              <dt className="text-creme/70">Ferramenta</dt>
              <dd className="text-right font-semibold text-creme">{row.tool}</dd>
              <dt className="text-creme/70">Entrega</dt>
              <dd className="text-right text-creme">{row.delivery}</dd>
              <dt className="text-creme/70">Inventário</dt>
              <dd className="text-right">
                <Share value={row.share} />
              </dd>
            </dl>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Highlights({ items }: { items: Highlight[] }) {
  return (
    <ul className="mt-8 grid gap-3 desk:mt-10 desk:max-w-[62%] desk:grid-cols-3">
      {items.map((item) => (
        <li key={item.label} className={`${surface} flex items-baseline gap-4 p-4 desk:block`}>
          <p className={item.text ? "t-val text-dourado desk:py-[0.22em]" : "t-num text-dourado"}>
            {item.value}
          </p>
          <p className="t-body text-creme desk:mt-2">{item.label}</p>
        </li>
      ))}
    </ul>
  );
}

function Module({
  eyebrow,
  title,
  text,
  items,
}: {
  eyebrow: string;
  title: string;
  text: string;
  items: Highlight[];
}) {
  return (
    <div className="flex flex-1 flex-col justify-center">
      <div className="desk:max-w-[52%]">
        <Header eyebrow={eyebrow} title={title} />
        <p className="t-body mt-5 text-creme/90">{text}</p>
      </div>
      <Highlights items={items} />
    </div>
  );
}

function Transition() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center text-center">
      <h1 className="t-title-lg text-creme desk:max-w-[76%]">
        Abriu um Lacta, a Páscoa ficou mais perto.
      </h1>
    </div>
  );
}

function Investment() {
  return (
    <div className="flex flex-1 flex-col justify-center">
      <Header title="Investimento" sub="Uma proposta em quatro módulos." />
      <ul className={`${surface} mt-6 divide-y divide-creme/15 desk:mt-8 desk:w-[70%]`}>
        {investment.map((row) => (
          <li
            key={row.name}
            className="flex flex-col gap-1 px-4 py-3 desk:flex-row desk:items-center desk:justify-between desk:gap-4"
          >
            <p className="t-body flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold text-creme">
              {row.name}
              {row.mandatory ? (
                <span className="t-chrome rounded-full border border-dourado px-3 py-1 font-semibold tracking-wider text-dourado uppercase">
                  obrigatório
                </span>
              ) : null}
            </p>
            <p className="t-val text-dourado desk:text-right">{row.value}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Results() {
  return (
    <div className="flex flex-1 flex-col justify-center">
      <Header title="Expectativa de resultados Mondelez" />
      <ul className="mt-8 grid grid-cols-2 gap-3 desk:mt-12 desk:grid-cols-4">
        {results.map((item) => (
          <li key={item.label} className={`${surface} p-4 desk:p-3`}>
            <p className="t-val text-dourado">{item.value}</p>
            <p className="t-body mt-2 text-creme/90">{item.label}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Closing() {
  return (
    <div className="flex flex-1 flex-col justify-center desk:max-w-[60%]">
      <h1 className="t-title text-creme">
        <span className="block">A Páscoa mora perto.</span>
        <span className="block text-dourado">Abriu um Lacta, celebrou.</span>
      </h1>
      <div className="mt-8 h-px w-24 bg-dourado" aria-hidden="true" />
      <p className="t-kicker mt-5 text-creme/85">{PARTNERSHIP}</p>
    </div>
  );
}

export const slides: SlideDef[] = [
  { id: "capa", label: "Capa", image: img01.url, side: "left", Content: Cover },
  { id: "linha-do-tempo", label: "Linha do tempo", image: img02.url, side: "left", Content: Timeline },
  { id: "tese", label: "Tese central", image: img03.url, side: "left", Content: Thesis },
  {
    id: "pascoa",
    label: "Módulo Páscoa",
    image: img04.url,
    side: "left",
    Content: () => <MediaModule title="Páscoa" period="22 a 28 de março de 2027" rows={pascoaRows} />,
  },
  {
    id: "pre-pascoa",
    label: "Módulo Pré-Páscoa",
    image: img05.url,
    side: "left",
    Content: () => (
      <MediaModule title="Pré-Páscoa" period="01 a 21 de março de 2027" rows={prePascoaRows} />
    ),
  },
  {
    id: "lojas",
    label: "Lojas Emblemáticas",
    image: img06.url,
    side: "left",
    Content: () => (
      <Module
        eyebrow="Lojas Emblemáticas"
        title="A Invasão Física"
        text="5 lojas emblemáticas transformadas em território oficial da Páscoa da Lacta."
        items={lojasHighlights}
      />
    ),
  },
  {
    id: "sampling",
    label: "Sampling",
    image: img07.url,
    side: "left",
    Content: () => (
      <Module
        eyebrow="Sampling"
        title="Amplificação Humana"
        text="O ciclo se fecha com presença humana: sampling e promoter no ponto de experiência."
        items={samplingHighlights}
      />
    ),
  },
  { id: "transicao", label: "Transição", image: img08.url, side: "center", Content: Transition },
  { id: "investimento", label: "Investimento", image: img09.url, side: "left", Content: Investment },
  {
    id: "resultados",
    label: "Expectativa de resultados Mondelez",
    image: img10.url,
    side: "center",
    Content: Results,
  },
  { id: "fechamento", label: "Fechamento", image: img11.url, side: "left", Content: Closing },
];
