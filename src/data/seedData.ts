import type { Couple, Family, OwnerGiftDTO } from '../types/database';

export interface RawReservation {
  id: string;
  gift_id: string;
  reserved_by_couple_id: string;
  reserved_by_member_role?: 'partner_1' | 'partner_2' | null;
  is_purchased: boolean;
  is_group_gift: boolean;
  contribution_amount: number | null;
  created_at: string;
}

export interface RawComment {
  id: string;
  gift_id: string;
  author_couple_id: string;
  content: string;
  created_at: string;
}

export interface LocalDatabaseState {
  family: Family;
  couples: Couple[];
  credentials: Record<string, string>;
  gifts: OwnerGiftDTO[];
  reservations: RawReservation[];
  comments: RawComment[];
}

export const DEFAULT_FAMILY_CODE =
  (import.meta.env.VITE_DEFAULT_FAMILY_CODE as string | undefined)?.trim() || 'NOEL-BULTEL-2026';
export const DEMO_FAMILY_ID = '11111111-1111-1111-1111-111111111111';

export const INITIAL_SEED_DATA: LocalDatabaseState = {
  family: {
    id: DEMO_FAMILY_ID,
    name: 'Famille Bultel',
    invite_code: DEFAULT_FAMILY_CODE,
    created_at: '2026-11-01T10:00:00.000Z',
  },
  couples: [
    {
      id: '55555555-5555-5555-5555-555555555501',
      family_id: DEMO_FAMILY_ID,
      couple_name: 'Laurine & Damien',
      nickname: null,
      partner_1_name: 'Laurine',
      partner_2_name: 'Damien',
      email: null,
      avatar_color: '#1B4332',
      created_at: '2026-11-01T10:01:00.000Z',
    },
    {
      id: '55555555-5555-5555-5555-555555555502',
      family_id: DEMO_FAMILY_ID,
      couple_name: 'Christophe & Laurence',
      nickname: null,
      partner_1_name: 'Christophe',
      partner_2_name: 'Laurence',
      email: null,
      avatar_color: '#9B2226',
      created_at: '2026-11-01T10:02:00.000Z',
    },
    {
      id: '55555555-5555-5555-5555-555555555503',
      family_id: DEMO_FAMILY_ID,
      couple_name: 'Florian & Mathilde',
      nickname: null,
      partner_1_name: 'Florian',
      partner_2_name: 'Mathilde',
      email: null,
      avatar_color: '#8C5A2B',
      created_at: '2026-11-01T10:03:00.000Z',
    },
    {
      id: '55555555-5555-5555-5555-555555555504',
      family_id: DEMO_FAMILY_ID,
      couple_name: 'Clara & Matthias',
      nickname: null,
      partner_1_name: 'Clara',
      partner_2_name: 'Matthias',
      email: null,
      avatar_color: '#2D6A4F',
      created_at: '2026-11-01T10:04:00.000Z',
    },
  ],
  credentials: {},
  gifts: [
    // Christophe & Laurence
    {
      id: '66666666-6666-6666-6666-666666666601',
      couple_id: '55555555-5555-5555-5555-555555555502',
      recipient_type: 'partner_1',
      title: 'abonnement Canard enchaîné 6 mois',
      description: null,
      url: 'https://boutique.lecanardenchaine.fr',
      image_url: null,
      price: 39,
      is_favorite: false,
      created_at: '2026-12-01T10:00:00.000Z',
    },
    {
      id: '66666666-6666-6666-6666-666666666602',
      couple_id: '55555555-5555-5555-5555-555555555502',
      recipient_type: 'partner_1',
      title: 'gants',
      description: 'M',
      url: 'https://www.amazon.fr',
      image_url: null,
      price: 13,
      is_favorite: false,
      created_at: '2026-12-01T10:05:00.000Z',
    },
    {
      id: '66666666-6666-6666-6666-666666666603',
      couple_id: '55555555-5555-5555-5555-555555555502',
      recipient_type: 'partner_1',
      title: 'pantoufles',
      description: 'Taille 44',
      url: 'https://www.amazon.fr',
      image_url: null,
      price: 27,
      is_favorite: false,
      created_at: '2026-12-01T10:10:00.000Z',
    },
    {
      id: '66666666-6666-6666-6666-666666666604',
      couple_id: '55555555-5555-5555-5555-555555555502',
      recipient_type: 'partner_2',
      title: "Coffret thés d'hiver",
      description: 'Thé noir épicé ou agrumes',
      url: null,
      image_url: null,
      price: 28,
      is_favorite: true,
      created_at: '2026-12-01T10:15:00.000Z',
    },
    {
      id: '66666666-6666-6666-6666-666666666605',
      couple_id: '55555555-5555-5555-5555-555555555502',
      recipient_type: 'partner_2',
      title: 'Écharpe en laine mérinos',
      description: 'Couleur beige ou vert sapin',
      url: null,
      image_url: null,
      price: 45,
      is_favorite: false,
      created_at: '2026-12-01T10:20:00.000Z',
    },
    {
      id: '66666666-6666-6666-6666-666666666606',
      couple_id: '55555555-5555-5555-5555-555555555502',
      recipient_type: 'couple',
      title: 'Jeu de société Les Aventuriers du Rail',
      description: 'Édition Europe',
      url: null,
      image_url: null,
      price: 42,
      is_favorite: true,
      created_at: '2026-12-01T10:25:00.000Z',
    },
    // Laurine & Damien
    {
      id: '66666666-6666-6666-6666-666666666607',
      couple_id: '55555555-5555-5555-5555-555555555501',
      recipient_type: 'partner_1',
      title: 'Bougie parfumée sapin',
      description: 'Cire végétale',
      url: null,
      image_url: null,
      price: 24,
      is_favorite: true,
      created_at: '2026-12-02T09:00:00.000Z',
    },
    {
      id: '66666666-6666-6666-6666-666666666608',
      couple_id: '55555555-5555-5555-5555-555555555501',
      recipient_type: 'partner_2',
      title: 'Casque audio sans fil',
      description: 'Réduction de bruit active',
      url: null,
      image_url: null,
      price: 120,
      is_favorite: false,
      created_at: '2026-12-02T09:10:00.000Z',
    },
    {
      id: '66666666-6666-6666-6666-666666666609',
      couple_id: '55555555-5555-5555-5555-555555555501',
      recipient_type: 'couple',
      title: 'Appareil à raclette 8 personnes',
      description: 'Avec pierre à griller',
      url: null,
      image_url: null,
      price: 65,
      is_favorite: false,
      created_at: '2026-12-02T09:20:00.000Z',
    },
    // Florian & Mathilde
    {
      id: '66666666-6666-6666-6666-666666666610',
      couple_id: '55555555-5555-5555-5555-555555555503',
      recipient_type: 'partner_1',
      title: 'Livre de cuisine bistrot',
      description: null,
      url: null,
      image_url: null,
      price: 29,
      is_favorite: false,
      created_at: '2026-12-03T11:00:00.000Z',
    },
    {
      id: '66666666-6666-6666-6666-666666666611',
      couple_id: '55555555-5555-5555-5555-555555555503',
      recipient_type: 'partner_2',
      title: 'Tasse en céramique artisanale',
      description: 'Ton crème ou terracotta',
      url: null,
      image_url: null,
      price: 22,
      is_favorite: true,
      created_at: '2026-12-03T11:10:00.000Z',
    },
    {
      id: '66666666-6666-6666-6666-666666666612',
      couple_id: '55555555-5555-5555-5555-555555555503',
      recipient_type: 'couple',
      title: 'Coffret week-end en Alsace',
      description: 'Idée cadeau commun',
      url: null,
      image_url: null,
      price: 150,
      is_favorite: false,
      created_at: '2026-12-03T11:20:00.000Z',
    },
    // Clara & Matthias
    {
      id: '66666666-6666-6666-6666-666666666613',
      couple_id: '55555555-5555-5555-5555-555555555504',
      recipient_type: 'partner_1',
      title: 'Plaid tout doux',
      description: 'Couleur écru',
      url: null,
      image_url: null,
      price: 35,
      is_favorite: false,
      created_at: '2026-12-04T14:00:00.000Z',
    },
    {
      id: '66666666-6666-6666-6666-666666666614',
      couple_id: '55555555-5555-5555-5555-555555555504',
      recipient_type: 'partner_2',
      title: 'Montre minimaliste',
      description: 'Bracelet cuir marron',
      url: null,
      image_url: null,
      price: 85,
      is_favorite: true,
      created_at: '2026-12-04T14:10:00.000Z',
    },
    {
      id: '66666666-6666-6666-6666-666666666615',
      couple_id: '55555555-5555-5555-5555-555555555504',
      recipient_type: 'couple',
      title: 'Cafetière italienne Bialetti',
      description: 'Format 6 tasses',
      url: null,
      image_url: null,
      price: 38,
      is_favorite: false,
      created_at: '2026-12-04T14:20:00.000Z',
    },
  ],
  reservations: [
    // Laurine & Damien réservent les gants et les pantoufles de Christophe
    {
      id: '77777777-7777-7777-7777-777777777701',
      gift_id: '66666666-6666-6666-6666-666666666602',
      reserved_by_couple_id: '55555555-5555-5555-5555-555555555501',
      reserved_by_member_role: 'partner_1',
      is_purchased: false,
      is_group_gift: false,
      contribution_amount: null,
      created_at: '2026-12-05T12:00:00.000Z',
    },
    {
      id: '77777777-7777-7777-7777-777777777702',
      gift_id: '66666666-6666-6666-6666-666666666603',
      reserved_by_couple_id: '55555555-5555-5555-5555-555555555501',
      reserved_by_member_role: 'partner_1',
      is_purchased: false,
      is_group_gift: false,
      contribution_amount: null,
      created_at: '2026-12-05T12:05:00.000Z',
    },
  ],
  comments: [],
};
