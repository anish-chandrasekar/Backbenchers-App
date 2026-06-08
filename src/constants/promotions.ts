import type { BrandGradientKey } from '@/constants/brand';
import { supabase } from '@/utils/supabase';

export type Promotion = {
  id: string;
  vendorId: string;
  title: string;
  description: string;
  discountLabel: string;
  terms: string;
  validUntil: string | null;
};

export type PromoSlide = {
  id: string;
  title: string;
  subtitle: string;
  cta: string;
  gradient: BrandGradientKey;
  vendorId?: string;
};

export type TrendingOffer = {
  id: string;
  name: string;
  category: string;
  discountLabel: string;
  imageUri: string;
  vendorId?: string;
};

export async function getPromotionsByVendor(vendorId: string): Promise<Promotion[]> {
  const { data, error } = await supabase
    .from('promotions')
    .select('*')
    .eq('vendor_id', vendorId)
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Failed to fetch promotions', error);
    return [];
  }

  const now = new Date();

  return (data ?? [])
    .filter((row) => {
      const validFrom = new Date(row.valid_from);
      const validUntil = row.valid_until ? new Date(row.valid_until) : null;
      return validFrom <= now && (!validUntil || validUntil >= now);
    })
    .map((row) => ({
      id: row.id,
      vendorId: row.vendor_id,
      title: row.title,
      description: row.description ?? '',
      discountLabel: row.discount_label,
      terms: row.terms ?? '',
      validUntil: row.valid_until,
    }));
}

export async function getCarouselSlides(): Promise<PromoSlide[]> {
  const { data, error } = await supabase
    .from('featured_offers')
    .select('*')
    .eq('offer_type', 'carousel')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Failed to fetch carousel slides', error);
    return [];
  }

  const now = new Date();

  return (data ?? [])
    .filter((row) => {
      const validFrom = new Date(row.valid_from);
      const validUntil = row.valid_until ? new Date(row.valid_until) : null;
      return validFrom <= now && (!validUntil || validUntil >= now);
    })
    .map((row) => ({
      id: row.id,
      title: row.title,
      subtitle: row.subtitle ?? '',
      cta: row.cta_text ?? 'View deal',
      gradient: (row.gradient ?? 'hero') as BrandGradientKey,
      vendorId: row.vendor_id ?? undefined,
    }));
}

export async function getTrendingOffers(): Promise<TrendingOffer[]> {
  const { data, error } = await supabase
    .from('featured_offers')
    .select('*')
    .eq('offer_type', 'trending')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Failed to fetch trending offers', error);
    return [];
  }

  const now = new Date();

  return (data ?? [])
    .filter((row) => {
      const validFrom = new Date(row.valid_from);
      const validUntil = row.valid_until ? new Date(row.valid_until) : null;
      return validFrom <= now && (!validUntil || validUntil >= now);
    })
    .map((row) => ({
      id: row.id,
      name: row.title,
      category: row.category ?? 'Deal',
      discountLabel: row.discount_label ?? '',
      imageUri: row.image_url ?? '',
      vendorId: row.vendor_id ?? undefined,
    }));
}
