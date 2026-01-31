
export enum ProjectStatus {
  Ativo = 'Ativo',
  Rascunho = 'Rascunho',
  Finalizado = 'Finalizado',
}

export interface Project {
  id: number;
  title: string;
  imageUrl: string;
  status: ProjectStatus;
  modified: string;
  author: string;
  modifiedDate: Date;
  data?: any;
}

export enum ProductCategory {
  Cereal = 'Cereal',
  Acougue = 'Açougue',
  Limpeza = 'Limpeza',
  Eletro = 'Eletro',
  Diversos = 'Diversos',
}

export interface Product {
  id: number;
  name: string;
  category: ProductCategory;
  categoryColor: string;
  price: string;
  imageUrl?: string;
}

export interface Template {
  id: string | number;
  title: string;
  description: string;
  imageUrl: string;
  folderId?: string | number; // Optional folder reference
  category?: 'REDES SOCIAIS' | 'ENCARTES' | 'CARTAZES' | 'TVs'; // Template category for default model selection
  badge?: string;
  badgeColor?: 'green' | 'primary';
  aspectRatio?: 'portrait' | 'video';
  borderColor?: 'orange' | 'green' | 'red' | 'pink' | 'sky' | 'amber';
  overlayCategory?: string;
  overlayTitle?: string;
}

export interface TemplateFolder {
  id: string | number;
  name: string;
  description?: string;
  createdAt: Date;
}

export interface Layer {
  id: number;
  name: string;
  type: string;
  icon: string;
  iconColor?: 'orange' | 'green' | 'blue' | 'slate';
  thumbnail?: string;
  isBackground?: boolean;
  visible: boolean;
  locked: boolean;
}

export interface SavedItem {
  id: string;
  name: string;
  category: string;
  price: string;
  imageUrl: string;
}

export interface RealItem {
  id: number;
  name: string;
  imageUrl: string;
  savedDate: string;
  price: string;
  status: 'active' | 'inactive';
  hasRealImage: boolean;
  category: string;
}

export interface LibraryProduct {
  id: string;
  name: string;
  imageUrl: string;
  price: {
    main: string;
    cents: string;
    unit: string;
  };
  fromPrice?: {
    main: string;
    cents: string;
  };
}

export interface ProductOnCanvas {
  id: number;
  name: string;
  imageUrl: string;
  price: {
    main: string;
    cents: string;
    unit: string;
  };
  fromPrice?: {
    main: string;
    cents: string;
  };
  highlightPrice: boolean;
  yellowBorder: boolean;
}

export const initialProducts: ProductOnCanvas[] = [
  {
    id: 1,
    name: 'COCA COLA 2 LITROS',
    imageUrl: 'https://d2rfo6yapuixuu.cloudfront.net/95018/pictures/2021/08/23/17/57/31/347_11945.png',
    price: { main: '11', cents: '55', unit: 'UNID' },
    fromPrice: { main: '12', cents: '90' },
    highlightPrice: true,
    yellowBorder: false,
  },
  {
    id: 2,
    name: 'CAFÉ LETICIA EXTRAFORTE 500 G',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBhTcaCp2FTHj8B6IFPwLdIb3SP-xUT43ZjsLj5DSTk7MQOMFhZKuUSy_KpoyTP-6pP17vv77AQ6uSFFiP8k8UqoWkYy7w26SjXdXbw47VInea0DT1psCxFJrjP1-4qr_C9w58BuZ2byX_v2ZyZoUSB0uOCACXft6OJnJNgMm5ZmDliKwlOMhwC3Fj8Rm09J1qamb6IctsTqdtAUfxajmyjCyXvIhCiSZdrzVNnKYw87Yb5hh2uDrw5dxRk2u6YmBeSRdxCaccBfK6e',
    price: { main: '32', cents: '99', unit: 'UNID' },
    highlightPrice: true,
    yellowBorder: false,
  }
];

export interface QuickEditorSettings {
  campaignTitle: string;
  campaignSubtitle: string;
  theme: string;
  headerBackgroundImage: string | null;
  showHeaderTexts: boolean;
  headerIconValue: string;
  headerIconType: 'icon' | 'image';
  footerText: string;
  storeName: string;
  selectedBoxes: string;
  selectedColors: string;
  generateCover: boolean;
  selectedFooter: string;
  zoom: string;
  selectedModelId: string;
  selectedText: string;
  layout: string;
}

export interface CanvasItem {
  id: string;
  parentId?: string;
  type: 'text' | 'image' | 'shape';
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  content?: string; // for text
  imageUrl?: string; // for image
  // Style properties
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: 'normal' | 'bold';
  textAlign?: 'left' | 'center' | 'right';
  color?: string;
  backgroundColor?: string;
  borderColor?: string;
  borderWidth?: number;
  borderStyle?: 'solid' | 'dashed' | 'dotted';
  borderRadius?: number;
}


// --- Scheduler Types ---

export interface QueuedFlyer {
  id: string;
  title: string;
  imageUrl: string;
  createdAt: string;
}

export type ScheduledEventStatus = 'AGENDADO' | 'PUBLICADO' | 'FALHA';
export type SocialChannel = 'whatsapp' | 'instagram' | 'facebook';

export interface ScheduledEvent {
  id: number;
  flyerId: string;
  title: string;
  date: Date;
  time: string;
  status: ScheduledEventStatus;
  channels: SocialChannel[];
}
// --- Layout Model Types ---

export type LayoutCategory = 'REDES SOCIAIS' | 'ENCARTES' | 'CARTAZES' | 'TVs';

export interface LayoutModel {
  id: string;
  name: string;
  category: LayoutCategory;
  width: number;
  height: number;
}

export const layoutModels: LayoutModel[] = [
  { id: 'fb-feed', name: 'Encarte feed facebook quadrado', category: 'REDES SOCIAIS', width: 1080, height: 1080 },
  { id: 'stories', name: 'Formato para status e stories', category: 'REDES SOCIAIS', width: 1080, height: 1920 },
  { id: 'insta-feed', name: 'Formato feed/reels instagram', category: 'REDES SOCIAIS', width: 1080, height: 1350 },
  { id: 'social-video', name: 'Vídeo tabela rede social', category: 'REDES SOCIAIS', width: 1080, height: 1080 },
  { id: 'encarte-print', name: 'Encarte grande para impressão', category: 'ENCARTES', width: 2480, height: 3508 },
  { id: 'encarte-a4', name: 'Encarte a4 para impressão', category: 'ENCARTES', width: 2480, height: 3508 },
  { id: 'encarte-a4-h', name: 'Encarte a4 horizontal para impressão', category: 'ENCARTES', width: 3508, height: 2480 },
  { id: 'cartaz-a4-v', name: 'Cartaz a4 vertical para impressão', category: 'CARTAZES', width: 2480, height: 3508 },
  { id: 'cartaz-a4-h', name: 'Cartaz a4 horizontal para impressão', category: 'CARTAZES', width: 3508, height: 2480 },
  { id: 'tv-h', name: 'Formato para tv horizontal', category: 'TVs', width: 1920, height: 1080 },
  { id: 'tv-v', name: 'Formato para tv vertical', category: 'TVs', width: 1080, height: 1920 },
  { id: 'tv-video-h', name: 'Vídeo tabela tv horizontal', category: 'TVs', width: 1920, height: 1080 },
  { id: 'tv-video-v', name: 'Vídeo tabela tv vertical', category: 'TVs', width: 1080, height: 1920 },
];

export const gradeCapacityMap: { [key: string]: number } = {
  'auto': 4,
  '1x1': 1,
  '2x1': 2,
  '2-cols': 2,
  '3x1': 3,
  '3-cols': 3,
  '2x2': 4,
  '4-cols': 4,
  '5-left': 5,
  '5-right': 5,
  '6-3x2': 6,
  '6-sides': 6,
  '7-top': 7,
  '7-bottom': 7,
  '7-side': 7,
  '4x2': 8,
  '8-top': 8,
  '8-bottom': 8,
  '3x3': 9,
  '10-side': 10,
  '11-center': 11,
  '11-top': 11,
  '12-top': 12,
  '4x3': 12,
  '12-bottom': 12,
  '13-side': 13,
  '14-v1': 14,
  '14-center-b': 14,
  '14-center-t': 14,
  '18-v1': 18,
  '18-v2': 18,
  'list-10': 10,
  'list-20': 20,
};
