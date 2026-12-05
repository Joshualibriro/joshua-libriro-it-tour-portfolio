import { CERTIFICATES } from "@/data/certificates";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";

// Certificates rendered as PEM-style blocks. Clicking one calls onSelectCertificate(cert).
export default function CertificatesSection({ onSelectCertificate }) {
  return (
    <section id="certificates" className="scroll-mt-24 space-y-6">
      <SectionHeader command="openssl x509 -in completion.pem -text" title="Certificates" />

      <div className="grid grid-cols-1 gap-6">
        {CERTIFICATES.map((cert) => (
          <button
            key={cert.id}
            type="button"
            onClick={() => onSelectCertificate(cert)}
            className="group text-left w-full border border-term-amber/40 bg-term-panel/90 hover:border-term-amber p-5 sm:p-7 transition-colors box-glow"
          >
            <p className="text-xs text-term-amber/80">-----BEGIN CERTIFICATE-----</p>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 my-4">
              <div className="space-y-3 max-w-2xl">
                <p className="text-xs text-term-green">
                  [signed] visited: {cert.companiesVisited.join(", ")}
                </p>
                <h3 className="font-display text-4xl sm:text-5xl leading-none text-term-amber text-glow-amber">
                  {cert.title}
                </h3>
                <p className="text-sm text-term-glow/80 leading-relaxed">{cert.description}</p>
                <dl className="grid grid-cols-[auto,1fr] gap-x-3 gap-y-0.5 text-xs pt-1">
                  <dt className="text-term-dim">subject:</dt>
                  <dd className="text-term-glow">{cert.recipient}</dd>
                  <dt className="text-term-dim">issuer:</dt>
                  <dd className="text-term-glow/80">{cert.issuer}</dd>
                  <dt className="text-term-dim">issued:</dt>
                  <dd className="text-term-glow/80">{cert.date}</dd>
                </dl>
              </div>

              <div className="shrink-0 flex flex-col items-stretch gap-3 md:w-72">
                {cert.image && (
                  <img
                    src={cert.image}
                    alt={cert.imageAlt ?? cert.title}
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover border border-term-amber/40 group-hover:border-term-amber transition-colors"
                  />
                )}
                <span className="text-center px-4 py-2 border border-term-amber/60 text-term-amber text-sm group-hover:bg-term-amber group-hover:text-term-void transition-colors">
                  [ Inspect credential ]
                </span>
              </div>
            </div>

            <p className="text-xs text-term-amber/80">-----END CERTIFICATE-----</p>
          </button>
        ))}
      </div>
    </section>
  );
}
