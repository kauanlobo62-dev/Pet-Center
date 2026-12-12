import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  OFFICIAL_WHATSAPP_URL,
  STORE_ADDRESS_FULL,
  STORE_OWNER,
  STORE_PHONE_DISPLAY,
} from '../data/petCenterData';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#061226] py-12 text-white">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <span className="font-display text-2xl font-semibold tracking-tight text-white">
              Pet Center
            </span>
            <p className="mt-2 text-sm text-white/75">
              Cuidando de quem você ama! · Pet shop e consultório veterinário {STORE_OWNER}
            </p>
            <p className="mt-1 text-xs text-white/60">
              {STORE_ADDRESS_FULL}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-white/80">
            <a
              href="#servicos"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Serviços
            </a>
            <a
              href="#prateleira"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Nutrição
            </a>
            <a
              href="#horarios"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Horários
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              {INSTAGRAM_HANDLE}
            </a>
            <a
              href={OFFICIAL_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#FF7B84] hover:text-white transition-colors whitespace-nowrap"
            >
              WhatsApp {STORE_PHONE_DISPLAY}
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Pet Center Divinópolis. Todos os direitos reservados.</p>
          <p>Seg–Sex 08:00–18:00 · Sábado 08:00–14:00 · Domingo Fechado</p>
        </div>
      </div>
    </footer>
  );
}
