import { useState } from 'react';
import { ArrowUpRight, Clock, Instagram, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import {
  GOLDEN_CINEMA_ASSET_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LOGO_ASSET_URL,
  OFFICIAL_WHATSAPP_URL,
  STORE_OWNER,
  STORE_PHONE_DISPLAY,
  useStoreStatus,
} from '../data/petCenterData';

export function HeroSection() {
  const [logoError, setLogoError] = useState(false);
  const [heroPhotoError, setHeroPhotoError] = useState(false);
  const storeStatus = useStoreStatus();

  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-[#081936] text-white"
    >
      {/* Subtle architectural gradient & cinematic grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 cinema-grain opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-[#006CB5]/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-[420px] w-[420px] rounded-full bg-[#D91E2A]/15 blur-[130px]"
      />

      {/* Red / White / Blue crisp hairline architectural stripe at top */}
      <div aria-hidden="true" className="relative z-20 flex h-1 w-full">
        <div className="w-1/3 bg-[#D91E2A]" />
        <div className="w-1/3 bg-white" />
        <div className="w-1/3 bg-[#006CB5]" />
      </div>

      {/* Widescreen Cinematic Film Frame: Golden Retriever catching red & white ball */}
      <div className="relative z-10 w-full overflow-hidden bg-[#061226]">
        <div className="relative mx-auto h-[260px] sm:h-[360px] lg:h-[460px] w-full max-w-[1440px]">
          {!heroPhotoError ? (
            <motion.img
              initial={{ scale: 1.04, opacity: 0.85 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              src={GOLDEN_CINEMA_ASSET_URL}
              alt="Golden Retriever correndo em câmera cinematográfica ao pôr do sol para pegar uma bolinha vermelha e branca"
              referrerPolicy="no-referrer"
              onError={() => setHeroPhotoError(true)}
              className="h-full w-full object-cover object-[center_40%]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-r from-[#061226] via-[#0A1E42] to-[#061226]">
              <span className="font-display text-2xl italic text-white/75">
                Pet Center Divinópolis — Cuidando de quem você ama!
              </span>
            </div>
          )}

          {/* Measured gradient scrim blending bottom edge seamlessly into Midnight Blue hero */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081936] via-[#081936]/20 to-black/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#081936]/60 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#081936]/60 to-transparent"
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-8 pb-12 lg:px-8 lg:pt-10 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Headline & Direct Action */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              {/* Quiet unboxed metadata kicker */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-white/75">
                <span>Centro, Divinópolis — MG</span>
                <span aria-hidden="true">·</span>
                <span>R. Minas Gerais, 1592</span>
                <span aria-hidden="true">·</span>
                <span className="text-white">{INSTAGRAM_HANDLE}</span>
              </div>

              <h1 className="mt-6 max-w-2xl font-display text-[clamp(2.4rem,4.5vw,4.15rem)] font-semibold leading-[1.06] tracking-tight text-white [text-wrap:balance]">
                Cuidando de quem{' '}
                <span className="italic font-normal text-white/95">
                  você ama
                </span>{' '}
                em cada detalhe.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                No coração de Divinópolis, o Pet Center reúne nutrição selecionada,
                banho e tosa com calma e atendimento próximo — da escolha da ração ideal
                ao cuidado semanal do seu melhor amigo.
              </p>

              <p className="mt-4 text-sm font-medium text-white/90">
                Pet shop e consultório veterinário{' '}
                <span className="font-semibold text-white">{STORE_OWNER}</span>
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href={OFFICIAL_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-md bg-[#D91E2A] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#B8141F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Agendar pelo WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#horarios"
                className="inline-flex items-center gap-2 py-2 text-sm font-medium text-white/85 underline decoration-white/30 underline-offset-8 transition-colors hover:text-white hover:decoration-white whitespace-nowrap shrink-0"
              >
                Ver horários e endereço
              </a>
            </div>
          </motion.div>

          {/* Right Column: Iconic Pet Center Emblem Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="flex flex-1 flex-col justify-between rounded-xl border border-white/15 bg-white p-6 text-[#0A1931] shadow-2xl shadow-black/30">
              <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#0A1E42]/70">
                <span>{STORE_OWNER}</span>
                <span className="font-mono tabular-nums text-[#D91E2A]">CEP 35500-007</span>
              </div>

              <div className="my-5 flex flex-1 items-center justify-center rounded-lg bg-[#F5F7FB] p-6 border border-[#0A1E42]/10">
                {!logoError ? (
                  <img
                    src={LOGO_ASSET_URL}
                    alt="Logotipo oficial Pet Center — Cuidando de quem você ama!"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="max-h-56 w-auto object-contain"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center py-8 text-center">
                    <span className="font-display text-3xl font-bold text-[#D91E2A]">
                      PET CENTER
                    </span>
                    <span className="mt-2 text-sm italic text-[#0A1E42]">
                      Cuidando de quem você ama!
                    </span>
                  </div>
                )}
              </div>

              <div className="border-t border-[#0A1E42]/10 pt-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#0A1E42]/65">
                      Atendimento presencial hoje ({storeStatus.todayName})
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#0A1E42]">
                      {storeStatus.statusLabel}
                    </p>
                  </div>
                  <span className="font-mono text-sm font-medium tabular-nums text-[#0A1E42]">
                    {storeStatus.todayHours}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column Architectural Anchor Strip below Hero Split */}
        <div
          id="loja"
          className="mt-14 grid grid-cols-1 gap-6 border-t border-white/15 pt-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D91E2A]" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium text-white/60">Localização</p>
              <p className="mt-1 text-sm font-medium text-white">
                R. Minas Gerais, 1592 · Centro
              </p>
              <p className="text-xs text-white/70">Divinópolis - MG, 35500-007</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#4BA3E3]" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium text-white/60">Horário Regular</p>
              <p className="mt-1 font-mono text-sm font-medium tabular-nums text-white">
                Seg–Sex · 08:00–18:00
              </p>
              <p className="font-mono text-xs tabular-nums text-white/70">
                Sábado 08:00–14:00 · Dom Fechado
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D91E2A]" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium text-white/60">WhatsApp & Telefone</p>
              <a
                href={OFFICIAL_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block font-mono text-sm font-medium tabular-nums text-white hover:underline underline-offset-4"
              >
                {STORE_PHONE_DISPLAY}
              </a>
              <p className="text-xs text-white/70">Atendimento direto da loja</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-[#4BA3E3]" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium text-white/60">Instagram Oficial</p>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-sm font-medium text-white hover:underline underline-offset-4"
              >
                {INSTAGRAM_HANDLE}
              </a>
              <p className="text-xs text-white/70">Rotina e novidades da loja</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
