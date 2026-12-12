import { FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Copy, Instagram, MapPin } from 'lucide-react';
import {
  buildWhatsAppMessageUrl,
  GOOGLE_MAPS_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  OFFICIAL_WHATSAPP_URL,
  STORE_ADDRESS_FULL,
  STORE_PHONE_DISPLAY,
  useStoreStatus,
  WEEKLY_SCHEDULE,
} from '../data/petCenterData';

export function VisitScheduleSection() {
  const storeStatus = useStoreStatus();
  const [copiedAddress, setCopiedAddress] = useState(false);

  const [tutorName, setTutorName] = useState('');
  const [petName, setPetName] = useState('');
  const [species, setSpecies] = useState<'Cão' | 'Gato'>('Cão');
  const [topic, setTopic] = useState('Banho e Tosa');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const handleCopyAddress = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(STORE_ADDRESS_FULL);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = STORE_ADDRESS_FULL;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2500);
    } catch {
      setCopiedAddress(false);
    }
  };

  const handlePrepareMessage = (e: FormEvent) => {
    e.preventDefault();
    const cleanTutor = tutorName.trim();
    const cleanPet = petName.trim();

    if (!cleanTutor || !cleanPet) {
      setFormError('Informe seu nome e o nome do seu pet para montar a mensagem.');
      setPreparedUrl(null);
      return;
    }

    setFormError('');
    const lines = [
      `Olá, Pet Center! Meu nome é ${cleanTutor}.`,
      `Tenho um ${species.toLowerCase()} chamado(a) ${cleanPet} e gostaria de atendimento para: ${topic}.`,
    ];
    if (notes.trim()) {
      lines.push(`Observação: ${notes.trim()}`);
    }

    setPreparedUrl(buildWhatsAppMessageUrl(lines.join(' ')));
  };

  return (
    <section
      id="horarios"
      className="relative overflow-hidden bg-[#081936] py-20 text-white lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 cinema-grain opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#4BA3E3]">
            Horários & Localização
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.85rem)] font-semibold leading-tight tracking-tight text-white [text-wrap:balance]">
            Visite nossa loja no Centro de Divinópolis ou fale direto conosco.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Complete Weekly Hours + Address Card */}
          <div className="flex flex-col justify-between rounded-xl border border-white/15 bg-[#061226]/70 p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    Horário de Funcionamento
                  </h3>
                  <p className="mt-1 text-xs text-white/70">
                    {storeStatus.statusLabel}
                  </p>
                </div>
                <span
                  className={`rounded-md px-3 py-1 text-xs font-semibold ${
                    storeStatus.isOpen
                      ? 'bg-[#006CB5] text-white'
                      : 'bg-[#D91E2A] text-white'
                  }`}
                >
                  {storeStatus.isOpen ? 'Aberto agora' : 'Fechado agora'}
                </span>
              </div>

              {/* Clean Tabular Weekly Hours Table */}
              <div className="mt-4 divide-y divide-white/10">
                {WEEKLY_SCHEDULE.map((item) => {
                  const isToday = item.id === storeStatus.todayId;
                  const isClosed = item.hours === 'Fechado';
                  return (
                    <div
                      key={item.day}
                      className={`flex items-center justify-between py-3 px-3 rounded-md transition-colors ${
                        isToday ? 'bg-white/10' : ''
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-sm capitalize ${
                            isToday ? 'font-semibold text-white' : 'text-white/80'
                          }`}
                        >
                          {item.day}
                        </span>
                        {isToday && (
                          <span className="text-xs font-semibold text-[#4BA3E3]">
                            · Hoje
                          </span>
                        )}
                      </div>

                      <span
                        className={`font-mono text-sm tabular-nums ${
                          isClosed
                            ? 'text-[#FF7B84] font-medium'
                            : isToday
                            ? 'text-white font-semibold'
                            : 'text-white/85'
                        }`}
                      >
                        {item.hours}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Address & Direct Links */}
            <div className="mt-8 border-t border-white/15 pt-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#D91E2A]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-white/60">
                    Endereço completo
                  </p>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-white">
                    {STORE_ADDRESS_FULL}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/15 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#4BA3E3]" aria-hidden="true" />
                      <span>Endereço copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copiar endereço</span>
                    </>
                  )}
                </button>

                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/15 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
                >
                  <span>Abrir no Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/15 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
                >
                  <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{INSTAGRAM_HANDLE}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Clean White WhatsApp Inquiry Builder */}
          <div className="flex flex-col justify-between rounded-xl bg-white p-6 text-[#0A1E42] shadow-2xl shadow-black/25 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between border-b border-[#0A1E42]/12 pb-5">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#0A1E42]">
                    Atendimento pelo WhatsApp
                  </h3>
                  <p className="mt-1 text-sm text-[#0A1E42]/70">
                    Envie uma mensagem pronta para {STORE_PHONE_DISPLAY} ou fale agora mesmo.
                  </p>
                </div>
              </div>

              <form onSubmit={handlePrepareMessage} className="mt-6 space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="tutor-name"
                      className="block text-xs font-semibold text-[#0A1E42]"
                    >
                      Seu nome
                    </label>
                    <input
                      id="tutor-name"
                      type="text"
                      value={tutorName}
                      onChange={(e) => {
                        setTutorName(e.target.value);
                        setPreparedUrl(null);
                      }}
                      placeholder="Ex.: Mariana Silva"
                      className="mt-1.5 w-full rounded-md border border-[#0A1E42]/20 bg-[#F5F7FB] px-3.5 py-2.5 text-sm text-[#0A1E42] placeholder:text-[#0A1E42]/40 focus:border-[#006CB5] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pet-name"
                      className="block text-xs font-semibold text-[#0A1E42]"
                    >
                      Nome do seu pet
                    </label>
                    <input
                      id="pet-name"
                      type="text"
                      value={petName}
                      onChange={(e) => {
                        setPetName(e.target.value);
                        setPreparedUrl(null);
                      }}
                      placeholder="Ex.: Thor ou Luna"
                      className="mt-1.5 w-full rounded-md border border-[#0A1E42]/20 bg-[#F5F7FB] px-3.5 py-2.5 text-sm text-[#0A1E42] placeholder:text-[#0A1E42]/40 focus:border-[#006CB5] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <span className="block text-xs font-semibold text-[#0A1E42]">
                      Espécie
                    </span>
                    <div className="mt-1.5 grid grid-cols-2 gap-1 rounded-md border border-[#0A1E42]/15 bg-[#F5F7FB] p-1">
                      {(['Cão', 'Gato'] as const).map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => {
                            setSpecies(item);
                            setPreparedUrl(null);
                          }}
                          className={`rounded py-2 text-xs font-semibold transition-colors ${
                            species === item
                              ? 'bg-[#0A1E42] text-white'
                              : 'text-[#0A1E42]/75 hover:text-[#0A1E42]'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="service-topic"
                      className="block text-xs font-semibold text-[#0A1E42]"
                    >
                      Assunto
                    </label>
                    <select
                      id="service-topic"
                      value={topic}
                      onChange={(e) => {
                        setTopic(e.target.value);
                        setPreparedUrl(null);
                      }}
                      className="mt-1.5 w-full rounded-md border border-[#0A1E42]/20 bg-[#F5F7FB] px-3.5 py-2.5 text-sm text-[#0A1E42] focus:border-[#006CB5] focus:bg-white focus:outline-none"
                    >
                      <option value="Banho e Tosa">Banho e Tosa</option>
                      <option value="Consulta Veterinária">Consulta Veterinária</option>
                      <option value="Ração e Petiscos">Ração e Petiscos</option>
                      <option value="Antipulgas e Cuidados">Antipulgas e Cuidados</option>
                      <option value="Acessórios e Guias">Acessórios e Guias</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="pet-notes"
                    className="block text-xs font-semibold text-[#0A1E42]"
                  >
                    Porte, ração preferida ou horário desejado (opcional)
                  </label>
                  <textarea
                    id="pet-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => {
                      setNotes(e.target.value);
                      setPreparedUrl(null);
                    }}
                    placeholder="Ex.: Golden Fórmula 15kg ou horário para sábado de manhã."
                    className="mt-1.5 w-full resize-none rounded-md border border-[#0A1E42]/20 bg-[#F5F7FB] px-3.5 py-2.5 text-sm text-[#0A1E42] placeholder:text-[#0A1E42]/40 focus:border-[#006CB5] focus:bg-white focus:outline-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-semibold text-[#D91E2A]">
                    {formError}
                  </p>
                )}

                {preparedUrl ? (
                  <div className="rounded-lg border border-[#006CB5]/25 bg-[#F5F7FB] p-4">
                    <p className="text-xs font-semibold text-[#0A1E42]">
                      Mensagem preparada para o Pet Center:
                    </p>
                    <p className="mt-1 text-xs text-[#0A1E42]/75">
                      Clique abaixo para abrir a conversa diretamente no WhatsApp da loja.
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <a
                        href={preparedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-md bg-[#D91E2A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B8141F] whitespace-nowrap shrink-0"
                      >
                        <span>Enviar no WhatsApp agora</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setPreparedUrl(null)}
                        className="text-xs font-semibold text-[#0A1E42]/70 hover:text-[#0A1E42] underline underline-offset-4"
                      >
                        Editar mensagem
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center rounded-md bg-[#0A1E42] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#112D60] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A1E42]"
                    >
                      Preparar mensagem
                    </button>

                    <a
                      href={OFFICIAL_WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D91E2A] hover:text-[#B8141F] underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      <span>Ou abrir WhatsApp direto</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
