import Image from "next/image";

/** Partner, funder and flight-provider logos. All render as light monochrome marks on the dark band. */
export const PARTNERS: { name: string; src: string }[] = [
  { name: "Australian Space Agency", src: "/images/partners/australian-space-agency-logo.png" },
  { name: "South Australian Space Industry Centre", src: "/images/partners/south-australian-space-industry-centre-logo.png" },
  { name: "Government of South Australia", src: "/images/partners/government-of-south-australia-logo.png" },
  { name: "Swedish Space Corporation", src: "/images/partners/ssc-logo.png" },
  { name: "University of South Australia", src: "/images/partners/university-of-south-australia-logo.png" },
  { name: "Innovation & Collaboration Centre", src: "/images/partners/innovation-collaboration-centre-logo.png" },
  { name: "Adelaide University", src: "/images/partners/adelaide-university-logo-blue.png" },
  { name: "RMIT University", src: "/images/partners/rmit-university-logo.png" },
  { name: "Numedico Technologies", src: "/images/partners/numedico-technologies-logo.png" },
  { name: "Space Medical Accelerator", src: "/images/partners/space-medical-accelerator-logo.png" },
  { name: "Hex20", src: "/images/partners/hex20-australia-logo-dark.png" },
  { name: "Agnikul", src: "/images/partners/agnikul-logo.png" },
  { name: "Onnes Cryogenics", src: "/images/partners/onnes-logo.png" },
  { name: "Cambrian Executive", src: "/images/partners/cambrian-executive-logo.png" },
  { name: "Stone & Chalk", src: "/images/partners/stone-and-chalk-logo.png" },
  { name: "AICRAFT", src: "/images/partners/aicraft-logo.png" },
  { name: "ASRO", src: "/images/partners/asro-logo.png" },
  { name: "Ablano", src: "/images/partners/ablano-logo.png" }
];

/** Full-width dark band (the footer's colour) holding the partner logo wall. */
export function PartnerBand({
  title = "Partners, funders and flight providers",
  lede
}: {
  title?: string;
  lede?: string;
}) {
  return (
    <section className="partners" aria-labelledby="partners-h">
      <div className="wrap">
        <div className="partners-head">
          <h2 id="partners-h">{title}</h2>
          {lede ? <p>{lede}</p> : null}
        </div>
        <ul className="logo-wall">
          {PARTNERS.map((p) => (
            <li key={p.name} className="logo-cell">
              <Image src={p.src} alt={p.name} fill sizes="180px" className="logo-img" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
