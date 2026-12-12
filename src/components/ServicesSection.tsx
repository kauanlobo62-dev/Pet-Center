import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { buildWhatsAppMessageUrl, SERVICE_PILLARS, STORE_OWNER } from '../data/petCenterData';

function ServiceIllustration({ serviceId }: { serviceId: string }) {
  // Architectural fine-line SVG compositions in red, navy blue, and white
  if (serviceId === 'banho-tosa') {
    return (
      <svg viewBox="0 0 280 180" className="h-44 w-full" aria-hidden="true">
        <rect x="20" y="24" width="240" height="132" rx="8" fill="none" stroke="#FFFFFF" strokeOpacity="0.14" />
        <path
          d="M70 112 C70 84, 108 66, 140 66 C172 66, 210 84, 210 112"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <circle cx="110" cy="54" r="10" fill="none" stroke="#D91E2A" strokeWidth="2" />
        <circle cx="145" cy="40" r="6" fill="none" stroke="#4BA3E3" strokeWidth="1.75" />
        <circle cx="172" cy="54" r="13" fill="none" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.5" />
        <path d="M56 124 H224" stroke="#D91E2A" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M84 138 H196" stroke="#4BA3E3" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.7" />
      </svg>
    );
  }

  if (serviceId === 'nutricao') {
    return (
      <svg viewBox="0 0 280 180" className="h-44 w-full" aria-hidden="true">
        <rect x="20" y="24" width="240" height="132" rx="8" fill="none" stroke="#FFFFFF" strokeOpacity="0.14" />
        <path d="M68 122 L82 68 H134 L148 122 Z" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round" />
        <path d="M90 86 H126" stroke="#D91E2A" strokeWidth="2" strokeLinecap="round" />
        <path d="M94 98 H122" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M162 114 C162 96, 214 96, 214 114 L218 124 H158 Z" fill="none" stroke="#4BA3E3" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="188" cy="84" r="5" fill="#D91E2A" />
        <circle cx="174" cy="76" r="3.5" fill="#FFFFFF" fillOpacity="0.65" />
        <circle cx="202" cy="74" r="3.5" fill="#FFFFFF" fillOpacity="0.65" />
      </svg>
    );
  }

  if (serviceId === 'farmacia') {
    return (
      <svg viewBox="0 0 280 180" className="h-44 w-full" aria-hidden="true">
        <rect x="20" y="24" width="240" height="132" rx="8" fill="none" stroke="#FFFFFF" strokeOpacity="0.14" />
        <path
          d="M140 44 L190 62 V98 C190 124 168 140 140 148 C112 140 90 124 90 98 V62 Z"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M140 74 V114" stroke="#D91E2A" strokeWidth="3" strokeLinecap="round" />
        <path d="M120 94 H160" stroke="#D91E2A" strokeWidth="3" strokeLinecap="round" />
        <circle cx="140" cy="94" r="32" fill="none" stroke="#4BA3E3" strokeOpacity="0.45" strokeDasharray="4 4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 280 180" className="h-44 w-full" aria-hidden="true">
      <rect x="20" y="24" width="240" height="132" rx="8" fill="none" stroke="#FFFFFF" strokeOpacity="0.14" />
      <circle cx="110" cy="92" r="30" fill="none" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="110" cy="92" r="14" fill="none" stroke="#4BA3E3" strokeWidth="1.75" />
      <path d="M138 78 C164 62, 198 70, 212 96" fill="none" stroke="#D91E2A" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="212" cy="96" r="7" fill="none" stroke="#FFFFFF" strokeWidth="2" />
      <path d="M72 132 H208" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function ServicesSection() {
  const [activeId, setActiveId] = useState<string>(SERVICE_PILLARS[0].id);
  const activeService =
    SERVICE_PILLARS.find((item) => item.id === activeId) ?? SERVICE_PILLARS[0];

  return (
    <section id="servicos" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#D91E2A]">
            Estrutura & Cuidado Diário · {STORE_OWNER}
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.85rem)] font-semibold leading-tight tracking-tight text-[#0A1E42] [text-wrap:balance]">
            Tudo o que seu cão ou gato precisa, em um único lugar no Centro.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Numbered Editorial Service List */}
          <div className="flex flex-col divide-y divide-[#0A1E42]/12 border-y border-[#0A1E42]/12 lg:col-span-6">
            {SERVICE_PILLARS.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  className={`group flex w-full items-start justify-between gap-4 py-6 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A1E42] ${
                    isSelected ? 'bg-[#F5F7FB] px-4 -mx-4 rounded-lg' : 'hover:bg-[#F5F7FB]/60'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`font-mono text-sm font-medium tabular-nums pt-1 transition-colors ${
                        isSelected ? 'text-[#D91E2A]' : 'text-[#0A1E42]/45 group-hover:text-[#0A1E42]'
                      }`}
                    >
                      {service.index}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#0A1E42]">
                        {service.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#0A1E42]/70">
                        {service.subtitle}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`mt-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-opacity ${
                      isSelected
                        ? 'text-[#D91E2A] opacity-100'
                        : 'text-[#0A1E42]/45 opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    {isSelected ? 'Selecionado' : 'Ver detalhes'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Editorial Detail Stage in Deep Navy */}
          <div className="flex flex-col lg:col-span-6">
            <div className="flex flex-1 flex-col justify-between rounded-xl bg-[#0A1E42] p-8 text-white shadow-xl shadow-[#0A1E42]/10 sm:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex items-center justify-between border-b border-white/15 pb-4">
                    <span className="font-mono text-xs font-medium text-white/70">
                      {activeService.index} Especialidade Pet Center
                    </span>
                    <span className="text-xs font-medium text-[#4BA3E3]">
                      Divinópolis · Centro
                    </span>
                  </div>

                  <div className="my-6 rounded-lg bg-[#061226]/75 p-4 border border-white/10">
                    <ServiceIllustration serviceId={activeService.id} />
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-white">
                    {activeService.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                    {activeService.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/15 pt-5">
                    {activeService.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-white/90"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#D91E2A]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 pt-4">
                <a
                  href={buildWhatsAppMessageUrl(activeService.whatsappPrompt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#D91E2A] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#B8141F] sm:w-auto whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Consultar no WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
