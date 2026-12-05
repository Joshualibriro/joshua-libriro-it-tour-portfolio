import BrandLogo from "@/components/ui/BrandLogo/BrandLogo";
import ModalShell from "@/components/ui/ModalShell/ModalShell";

// Inspection modal for a single certificate.
export default function CertificateModal({ certificate, onClose }) {
  const rows = [
    ["Recipient", certificate.recipient],
    ["Issuing body", certificate.issuer],
    ["Date awarded", certificate.date],
    ["Awarded at", certificate.location],
    ["Companies visited", certificate.companiesVisited.join(", ")],
  ];

  return (
    <ModalShell title="openssl verify completion.pem" tone="amber" onClose={onClose} className="max-w-xl">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <BrandLogo size="lg" />
          <div>
            <p className="text-xs text-term-green">completion.pem: OK</p>
            <h3 className="font-display text-4xl leading-none text-term-amber text-glow-amber">
              {certificate.title}
            </h3>
          </div>
        </div>

        {certificate.image && (
          <a href={certificate.image} target="_blank" rel="noopener noreferrer" className="block" title="Open full size">
            <img
              src={certificate.image}
              alt={certificate.imageAlt ?? certificate.title}
              className="w-full border border-term-amber/40 hover:border-term-amber transition-colors"
            />
          </a>
        )}

        <dl className="p-4 border border-term-line bg-term-void/80 space-y-2 text-sm">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4">
              <dt className="text-term-dim">{label}</dt>
              <dd className="text-term-glow text-right">{value}</dd>
            </div>
          ))}
        </dl>

        <div>
          <h4 className="text-sm text-term-amber mb-2.5">Tour focus areas</h4>
          <ul className="space-y-1 text-sm">
            {certificate.skills.map((skill) => (
              <li key={skill} className="text-term-glow/85">
                <span className="text-term-green">[ok]</span> {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </ModalShell>
  );
}
