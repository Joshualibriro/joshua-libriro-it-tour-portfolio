import { useRef } from "react";
import BrandLogo from "@/components/ui/BrandLogo/BrandLogo";
import TerminalWindow from "@/components/ui/TerminalWindow/TerminalWindow";
import { TECH_STACK } from "@/data/profile";

// Dedicated "About Me" page. Photo state lives in the parent so an uploaded
// photo survives switching back to the tour page.
export default function AboutPage({ photo, photoError, onPhotoError, onPhotoUpload, onBack }) {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onPhotoUpload(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="mb-6 flex items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="px-3 py-1.5 border border-term-green/40 text-term-green text-sm hover:bg-term-green/10 transition-colors"
        >
          cd ..
        </button>
        <span className="text-xs text-term-dim truncate">~/profile/joshua-libriro</span>
      </div>

      <TerminalWindow title="jlibriro@tour26: ~/profile" status="whoami" className="crt-on">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Photo frame */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-64 h-72 sm:w-72 sm:h-80 overflow-hidden border border-term-green/50 bg-term-void box-glow">
              {!photoError ? (
                <>
                  <img
                    src={photo}
                    alt="Joshua Libriro"
                    onError={onPhotoError}
                    className="w-full h-full object-cover grayscale contrast-125"
                  />
                  {/* Phosphor tint + scanlines */}
                  <div className="absolute inset-0 bg-term-green mix-blend-multiply opacity-80" aria-hidden="true" />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    aria-hidden="true"
                    style={{
                      background:
                        "repeating-linear-gradient(to bottom, transparent 0 2px, rgba(0,0,0,0.35) 2px 3px)",
                    }}
                  />
                </>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                  <BrandLogo size="xl" />
                  <p className="mt-4 text-sm text-term-red">photo.jpg: no such file</p>
                  <p className="mt-1 text-xs text-term-dim">
                    Add it at{" "}
                    <code className="text-term-green break-all">
                      public/images/Messenger_creation_3DDA548A-F372-4D6A-8D16-E36F6AE1F296.jpeg
                    </code>{" "}
                    or upload one below.
                  </p>
                </div>
              )}
              <span className="absolute top-2 left-2 text-[10px] text-term-void bg-term-green px-1">
                REC ●
              </span>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-3 right-3 px-2.5 py-1 bg-term-void/90 border border-term-green/50 text-xs text-term-green hover:bg-term-green hover:text-term-void transition-colors"
              >
                [ Change photo ]
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
          </div>

          {/* Bio */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-sm text-term-dim">
                <span className="text-term-green">$</span> cat about.txt
              </p>
              <h1
                className="glitch font-display text-6xl leading-none text-term-green text-glow mt-2"
                data-text="Joshua Libriro"
              >
                Joshua Libriro
              </h1>
              <p className="text-term-amber text-sm mt-2">
                Information Technology student, Davao City, Philippines
              </p>
            </div>

            <p className="text-term-glow/80 leading-relaxed text-sm sm:text-base max-w-[65ch]">
              I am an Information Technology student who likes building clean, responsive, and
              intuitive web experiences. On our November 25, 2026 IT Educational Tour in Davao
              City, I saw industry software workflows and enterprise infrastructure firsthand at{" "}
              <span className="text-term-green">Jairosoft, INC</span> and{" "}
              <span className="text-term-amber">PLDT VITRO, INC</span>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 border border-term-line bg-term-void/70">
                <p className="text-term-green text-sm mb-1.5">&gt; frontend_developer</p>
                <p className="text-xs text-term-glow/70 leading-relaxed">
                  Building responsive interfaces and component-driven web apps with React,
                  Next.js, and Tailwind CSS.
                </p>
              </div>
              <div className="p-4 border border-term-line bg-term-void/70">
                <p className="text-term-amber text-sm mb-1.5">&gt; tour_focus</p>
                <p className="text-xs text-term-glow/70 leading-relaxed">
                  Connecting frontend engineering at Jairosoft, INC with Tier-III data center
                  operations and network resilience at PLDT VITRO, INC.
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm text-term-dim mb-3">
                <span className="text-term-green">$</span> ls ~/stack
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm">
                {TECH_STACK.map((skill) => (
                  <li key={skill} className="text-term-glow/85">
                    <span className="text-term-green">[ok]</span> {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </TerminalWindow>
    </main>
  );
}
