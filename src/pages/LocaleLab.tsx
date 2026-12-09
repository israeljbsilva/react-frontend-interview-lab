import { setupI18n } from "@lingui/core";
import { useMemo, useState } from "react";

// Internacionalização. No Angular, catálogos traduzem mensagens e pipes formatam números.
const messages = {
  "pt-BR": { heading: "Orçamento", deliveryEstimate: "A entrega está prevista para amanhã.", item: "item", items: "itens" },
  "en-US": { heading: "Estimate", deliveryEstimate: "Your order should arrive tomorrow.", item: "item", items: "items" },
};
type Locale = keyof typeof messages;

export default function LocaleLab() {
  const [locale, setLocale] = useState<Locale>("pt-BR");
  const [count, setCount] = useState(1);
  const i18n = useMemo(() => setupI18n({ locale, messages }), [locale]);
  const category = new Intl.PluralRules(locale).select(count);
  const total = new Intl.NumberFormat(locale, { style: "currency", currency: "BRL" }).format(count * 12.5);
  return <section className="panel"><h2>Lingui · orçamento bilíngue</h2>
    <label>Idioma<select value={locale} onChange={event => setLocale(event.target.value as Locale)}><option>pt-BR</option><option>en-US</option></select></label>
    <label>Quantidade<input type="number" min="0" value={count} onChange={event => setCount(Math.max(0, Number(event.target.value)))} /></label>
    <article lang={locale}><h3>{i18n._("heading")}</h3><output>{count} {i18n._(category === "one" ? "item" : "items")} · {total}</output><p>{i18n._("deliveryEstimate")}</p></article>
    <p>Alterne o idioma com dois itens. O catálogo muda o título, o locale determina o plural e a pontuação do preço. A moeda continua sendo o real.</p>
  </section>;
}
