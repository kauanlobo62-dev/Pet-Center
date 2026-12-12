import { useEffect, useState } from 'react';
import goldenCinemaImg from '../assets/images/golden_retriever_ball_cinema_1797074885987.jpg';

export const OFFICIAL_WHATSAPP_URL =
  'https://wa.me/553732223524?partnertoken=eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3OTcwNzQ1MzEsInVybCI6Imh0dHBzOi8vd2EubWUvNTUzNzMyMjIzNTI0IiwicGxhY2VpZCI6IkNoSUo4MGQxNnBHbG9BQVJKbTh6aDg3TG5RZyIsImlzcyI6Ikdvb2dsZSIsImlhdCI6MTc5NzA3NDIzMX0.cY2jtAbivBZitpgD5dW_UCwf3-neS1MuhxtNogMs9CJIzhyOLmQgB20HJg1KcAYAbNaGd3-Uq4iXRpYNaZViEQ';

export const INSTAGRAM_HANDLE = '@petcenterdivioficial';
export const INSTAGRAM_URL = 'https://www.instagram.com/petcenterdivioficial/';

export const STORE_OWNER = 'Dr. Márcio Ribeiro Junior';
export const STORE_ADDRESS_FULL =
  'R. Minas Gerais, 1592 - Centro, Divinópolis - MG, 35500-007';
export const STORE_PHONE_DISPLAY = '(37) 3222-3524';
export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=R.+Minas+Gerais,+1592+-+Centro,+Divin%C3%B3polis+-+MG,+35500-007';

export const LOGO_ASSET_URL = '/assets/aistudio/1797074340874_798375fa.png';
export const SHELF_ASSET_URL =
  '/assets/aistudio/IMG_044555d0-f616-4263-b996-3755a02bc868_64813382.jpg';
export const GOLDEN_CINEMA_ASSET_URL = goldenCinemaImg;

export function buildWhatsAppMessageUrl(message: string): string {
  return `https://wa.me/553732223524?text=${encodeURIComponent(message)}`;
}

export interface DaySchedule {
  id: number; // 0 = Sunday, 1 = Monday, ... 6 = Saturday
  day: string;
  hours: string;
  openMinutes: number | null;
  closeMinutes: number | null;
}

export const WEEKLY_SCHEDULE: DaySchedule[] = [
  { id: 1, day: 'segunda-feira', hours: '08:00–18:00', openMinutes: 8 * 60, closeMinutes: 18 * 60 },
  { id: 2, day: 'terça-feira', hours: '08:00–18:00', openMinutes: 8 * 60, closeMinutes: 18 * 60 },
  { id: 3, day: 'quarta-feira', hours: '08:00–18:00', openMinutes: 8 * 60, closeMinutes: 18 * 60 },
  { id: 4, day: 'quinta-feira', hours: '08:00–18:00', openMinutes: 8 * 60, closeMinutes: 18 * 60 },
  { id: 5, day: 'sexta-feira', hours: '08:00–18:00', openMinutes: 8 * 60, closeMinutes: 18 * 60 },
  { id: 6, day: 'sábado', hours: '08:00–14:00', openMinutes: 8 * 60, closeMinutes: 14 * 60 },
  { id: 0, day: 'domingo', hours: 'Fechado', openMinutes: null, closeMinutes: null },
];

export interface LiveStoreStatus {
  todayId: number;
  todayName: string;
  todayHours: string;
  isOpen: boolean;
  statusLabel: string;
}

export function getDivinopolisStoreStatus(now: Date = new Date()): LiveStoreStatus {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });

  const parts = formatter.formatToParts(now);
  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const weekdayPart = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hourPart = Number(parts.find((p) => p.type === 'hour')?.value ?? '9');
  const minutePart = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

  const todayId = weekdayMap[weekdayPart] ?? 1;
  const currentMinutes = (hourPart === 24 ? 0 : hourPart) * 60 + minutePart;
  const schedule = WEEKLY_SCHEDULE.find((item) => item.id === todayId) ?? WEEKLY_SCHEDULE[0];

  if (schedule.openMinutes === null || schedule.closeMinutes === null) {
    return {
      todayId,
      todayName: schedule.day,
      todayHours: schedule.hours,
      isOpen: false,
      statusLabel: 'Fechado hoje · Abre segunda às 08:00',
    };
  }

  const isOpen =
    currentMinutes >= schedule.openMinutes && currentMinutes < schedule.closeMinutes;

  let statusLabel = '';
  if (isOpen) {
    const closeHour = String(Math.floor(schedule.closeMinutes / 60)).padStart(2, '0');
    statusLabel = `Aberto agora · Hoje até ${closeHour}:00`;
  } else if (currentMinutes < schedule.openMinutes) {
    statusLabel = 'Abre hoje às 08:00';
  } else {
    statusLabel =
      todayId === 6
        ? 'Fechado agora · Abre segunda às 08:00'
        : 'Fechado agora · Abre amanhã às 08:00';
  }

  return {
    todayId,
    todayName: schedule.day,
    todayHours: schedule.hours,
    isOpen,
    statusLabel,
  };
}

export function useStoreStatus(): LiveStoreStatus {
  const [status, setStatus] = useState<LiveStoreStatus>(() =>
    getDivinopolisStoreStatus()
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStatus(getDivinopolisStoreStatus());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return status;
}

export interface ServicePillar {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  whatsappPrompt: string;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'banho-tosa',
    index: '01.',
    title: 'Banho & Tosa com Calma',
    subtitle: 'Higiene, conforto térmico e respeito ao temperamento do seu pet',
    description:
      'Atendimento com hora marcada no Centro de Divinópolis, utilizando água em temperatura ideal, cosméticos suaves e secagem cuidadosa para reduzir o estresse de cães e gatos.',
    highlights: [
      'Banho terapêutico e hidratação de pelagem',
      'Tosa higiênica, na tesoura ou à máquina',
      'Corte de unhas e limpeza auricular segura',
    ],
    whatsappPrompt:
      'Olá, Pet Center! Gostaria de consultar horários disponíveis para Banho e Tosa.',
  },
  {
    id: 'nutricao',
    index: '02.',
    title: 'Nutrição & Ração Selecionada',
    subtitle: 'Marcas confiáveis para cada porte, idade e necessidade',
    description:
      'Prateleira sempre abastecida com linhas reconhecidas como Golden, Pedigree e Whiskas — além de sachês, latas, biscoitos e opções light para manter a vitalidade em dia.',
    highlights: [
      'Rações secas para filhotes, adultos e controle de peso',
      'Alimentos úmidos e sachês de alta palatabilidade',
      'Orientação presencial para troca ou escolha da dieta',
    ],
    whatsappPrompt:
      'Olá, Pet Center! Quero consultar preços e estoque de rações para o meu pet.',
  },
  {
    id: 'farmacia',
    index: '03.',
    title: 'Bem-Estar & Proteção',
    subtitle: 'Cuidados preventivos que protegem toda a família',
    description:
      'Seleção de antipulgas, carrapaticidas, vermífugos e itens de higiene diária para garantir que seu companheiro aproveite os passeios e a rotina dentro de casa com segurança.',
    highlights: [
      'Controle sazonal de pulgas e carrapatos',
      'Suplementos e cuidados odontológicos caninos',
      'Tapetes higiênicos e areias sanitárias',
    ],
    whatsappPrompt:
      'Olá, Pet Center! Preciso de orientação sobre antipulgas, vermífugos ou cuidados preventivos.',
  },
  {
    id: 'acessorios',
    index: '04.',
    title: 'Acessórios & Dia a Dia',
    subtitle: 'Conforto dentro de casa e segurança nos passeios pelo Centro',
    description:
      'Coleiras, peitorais resistentes, comedouros ergonômicos, camas macias e brinquedos selecionados para estimular o faro e gastar energia de forma saudável.',
    highlights: [
      'Guias e peitorais ajustáveis por porte',
      'Comedouros, bebedouros e tapetes refrescantes',
      'Brinquedos interativos e mordedores duráveis',
    ],
    whatsappPrompt:
      'Olá, Pet Center! Gostaria de ver opções de guias, camas e acessórios disponíveis na loja.',
  },
];

export type ShelfCategory = 'todos' | 'caes' | 'gatos' | 'petiscos';

export interface ShelfProduct {
  id: string;
  name: string;
  brand: string;
  category: Exclude<ShelfCategory, 'todos'>;
  categoryLabel: string;
  detail: string;
}

export const SHELF_PRODUCTS: ShelfProduct[] = [
  {
    id: 'golden-formula',
    name: 'Golden Fórmula Cães Adultos',
    brand: 'PremieRpet',
    category: 'caes',
    categoryLabel: 'Cães · Nutrição Diária',
    detail: 'Alimento completo de alta digestibilidade, presente na prateleira principal da loja.',
  },
  {
    id: 'golden-light',
    name: 'Golden Light Cães Adultos',
    brand: 'PremieRpet',
    category: 'caes',
    categoryLabel: 'Cães · Controle de Peso',
    detail: 'Teor reduzido de calorias e gorduras para cães com tendência ao sobrepeso.',
  },
  {
    id: 'golden-gatos',
    name: 'Golden Gatos Adultos & Castrados',
    brand: 'PremieRpet',
    category: 'gatos',
    categoryLabel: 'Gatos · Nutrição Completa',
    detail: 'Auxilia no controle do pH urinário e na manutenção da pelagem saudável.',
  },
  {
    id: 'whiskas-sache',
    name: 'Whiskas Sachês & Latas Variadas',
    brand: 'Whiskas',
    category: 'gatos',
    categoryLabel: 'Gatos · Refeição Úmida',
    detail: 'Diversos sabores em sachê e lata para complementar a hidratação diária dos felinos.',
  },
  {
    id: 'pedigree-sache',
    name: 'Pedigree Sachês & Patês em Lata',
    brand: 'Pedigree',
    category: 'caes',
    categoryLabel: 'Cães · Refeição Úmida',
    detail: 'Porções individuais e latas equilibradas para cães filhotes e adultos.',
  },
  {
    id: 'biscrok-snacks',
    name: 'Pedigree Biscrok & Snacks',
    brand: 'Pedigree',
    category: 'petiscos',
    categoryLabel: 'Petiscos · Recompensa',
    detail: 'Biscoitos crocantes e snacks macios para adestramento e carinho após o passeio.',
  },
];
