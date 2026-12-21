import { createClient } from '@supabase/supabase-js';
import { INITIAL_PRODUCTS } from '../data/initialProducts.ts';
import type { Product } from '../types.ts';
import type { PromoBannerItem } from '../components/ImageBannerManager.tsx';
import { DEFAULT_TESTIMONIALS } from '../components/TestimonialsSection.tsx';
import type { Testimonial } from '../components/TestimonialsSection.tsx';

const SUPABASE_URL = (import.meta as any).env?.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(
  SUPABASE_URL && 
  SUPABASE_ANON_KEY && 
  SUPABASE_URL.trim() !== '' && 
  SUPABASE_ANON_KEY.trim() !== ''
);

export const supabase = isSupabaseConfigured
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

const PRODUCTS_CACHE_KEY = 'thalita_store_products_v3';
const BANNERS_CACHE_KEY = 'thalita_store_banners_v3';

export function getLocalProducts(): Product[] {
  try {
    const raw = window.localStorage.getItem(PRODUCTS_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as Product[];
      }
    }
  } catch {
    // ignore
  }
  return INITIAL_PRODUCTS;
}

export function saveLocalProducts(products: Product[]): void {
  try {
    window.localStorage.setItem(PRODUCTS_CACHE_KEY, JSON.stringify(products));
  } catch {
    // ignore quota error
  }
}

export function getLocalBanners(): PromoBannerItem[] {
  try {
    const raw = window.localStorage.getItem(BANNERS_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed as PromoBannerItem[];
      }
    }
  } catch {
    // ignore
  }
  return [];
}

export function saveLocalBanners(banners: PromoBannerItem[]): void {
  try {
    window.localStorage.setItem(BANNERS_CACHE_KEY, JSON.stringify(banners));
  } catch {
    // ignore quota error
  }
}

export async function fetchStoreProducts(): Promise<Product[]> {
  // 1. Try Supabase if configured in client
  if (supabase) {
    try {
      const { data, error } = await (supabase as any)
        .from('products')
        .select('*');
      if (!error && Array.isArray(data) && data.length > 0) {
        const remote = data.map((row: any) => row.data || {
          id: row.id,
          name: row.name,
          category: row.category,
          price: row.price,
          description: row.description,
          pedagogicalObjective: row.pedagogical_objective || row.pedagogicalObjective,
          finishDetails: row.finish_details || row.finishDetails,
          allowPersonalization: row.allow_personalization !== undefined ? row.allow_personalization : row.allowPersonalization,
          imageUrl: row.image_url || row.imageUrl,
          illustrationKey: row.illustration_key || row.illustrationKey,
        }) as Product[];
        saveLocalProducts(remote);
        return remote;
      }
    } catch (err) {
      console.warn('Supabase products fetch failed, attempting API fallback:', err);
    }
  }

  // 2. Try Server API
  try {
    const res = await fetch('/api/products');
    if (res.ok) {
      const json = await res.json();
      if (Array.isArray(json?.products) && json.products.length > 0) {
        saveLocalProducts(json.products);
        return json.products;
      }
    }
  } catch {
    // Server not available (e.g. static hosting on Vercel)
  }

  // 3. Fallback to LocalStorage or Initial products
  return getLocalProducts();
}

const INSTITUTIONAL_BANNER_ID = 'institutional-banner';
const INSTITUTIONAL_BANNER_TITLE = 'INSTITUTIONAL_BANNER';
const TESTIMONIALS_ROW_ID = 'store-testimonials';
const TESTIMONIALS_ROW_TITLE = 'STORE_TESTIMONIALS';

export async function fetchStoreBanners(): Promise<PromoBannerItem[]> {
  const isPromoBanner = (item: any) =>
    item?.id !== INSTITUTIONAL_BANNER_ID &&
    item?.title !== INSTITUTIONAL_BANNER_TITLE &&
    item?.id !== TESTIMONIALS_ROW_ID &&
    item?.title !== TESTIMONIALS_ROW_TITLE;

  // 1. Try Supabase if configured in client
  if (supabase) {
    try {
      const { data, error } = await (supabase as any)
        .from('banners')
        .select('*')
        .order('order_index', { ascending: true });
      if (!error && Array.isArray(data)) {
        const remote = data
          .filter(isPromoBanner)
          .map((row: any, idx: number) => row.data || {
            id: row.id,
            imageUrl: row.image_url || row.imageUrl,
            title: row.title || undefined,
            subtitle: row.subtitle || undefined,
            order: row.order_index ?? idx,
          })
          .filter(isPromoBanner) as PromoBannerItem[];
        saveLocalBanners(remote);
        return remote;
      }
    } catch (err) {
      console.warn('Supabase banners fetch failed, attempting API fallback:', err);
    }
  }

  // 2. Try Server API
  try {
    const res = await fetch('/api/banners');
    if (res.ok) {
      const json = await res.json();
      if (Array.isArray(json?.banners)) {
        const filtered = (json.banners as PromoBannerItem[]).filter(isPromoBanner);
        saveLocalBanners(filtered);
        return filtered;
      }
    }
  } catch {
    // Server not available
  }

  // 3. Fallback to LocalStorage
  return getLocalBanners().filter(isPromoBanner);
}

export async function saveProductToStore(
  productData: Omit<Product, 'id'>,
  isEditing: boolean,
  existingId?: string,
  adminPassword?: string
): Promise<{ product: Product; products: Product[] }> {
  const currentProducts = getLocalProducts();
  const id = isEditing && existingId ? existingId : `prod-${Math.random().toString(36).substring(2, 10)}`;

  const savedProduct: Product = {
    ...productData,
    id,
    price: Math.round(productData.price * 100) / 100,
  };

  let updatedList: Product[];
  if (isEditing) {
    updatedList = currentProducts.map((p) => (p.id === id ? savedProduct : p));
  } else {
    updatedList = [savedProduct, ...currentProducts];
  }

  // 1. Save to local cache immediately
  saveLocalProducts(updatedList);

  // 2. Save directly to Supabase if client credentials present
  if (supabase) {
    try {
      await (supabase as any).from('products').upsert({
        id: savedProduct.id,
        name: savedProduct.name,
        category: savedProduct.category,
        price: savedProduct.price,
        description: savedProduct.description,
        pedagogical_objective: savedProduct.pedagogicalObjective,
        finish_details: savedProduct.finishDetails,
        allow_personalization: savedProduct.allowPersonalization,
        image_url: savedProduct.imageUrl || null,
        illustration_key: savedProduct.illustrationKey || null,
        data: savedProduct,
      }, { onConflict: 'id' });
    } catch (err) {
      console.error('Supabase direct product upsert error:', err);
    }
  }

  // 3. Attempt Server API sync
  try {
    const url = isEditing ? `/api/products/${id}` : '/api/products';
    const method = isEditing ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'x-admin-password': adminPassword || 'thalita123',
      },
      body: JSON.stringify(savedProduct),
    });
    if (res.ok) {
      const json = await res.json();
      if (Array.isArray(json?.products)) {
        updatedList = json.products;
        saveLocalProducts(updatedList);
      }
    }
  } catch {
    // server optional
  }

  return { product: savedProduct, products: updatedList };
}

export async function deleteProductFromStore(
  id: string,
  currentProducts: Product[],
  adminPassword?: string
): Promise<Product[]> {
  const filtered = currentProducts.filter((p) => p.id !== id);
  saveLocalProducts(filtered);

  if (supabase) {
    try {
      await (supabase as any).from('products').delete().eq('id', id);
    } catch (err) {
      console.error('Supabase direct product delete error:', err);
    }
  }

  try {
    await fetch(`/api/products/${id}`, {
      method: 'DELETE',
      headers: {
        'x-admin-password': adminPassword || 'thalita123',
      },
    });
  } catch {
    // server optional
  }

  return filtered;
}

export async function saveBannerToStore(
  bannerData: { imageUrl: string; title?: string; subtitle?: string },
  currentBanners: PromoBannerItem[],
  adminPassword?: string
): Promise<PromoBannerItem[]> {
  const id = `banner-${Math.random().toString(36).substring(2, 10)}`;
  const newBanner: PromoBannerItem = {
    id,
    imageUrl: bannerData.imageUrl,
    title: bannerData.title,
    subtitle: bannerData.subtitle,
    order: currentBanners.length,
  };

  const updatedBanners = [...currentBanners, newBanner];
  saveLocalBanners(updatedBanners);

  if (supabase) {
    try {
      await (supabase as any).from('banners').upsert({
        id: newBanner.id,
        image_url: newBanner.imageUrl,
        title: newBanner.title || null,
        subtitle: newBanner.subtitle || null,
        order_index: newBanner.order,
        data: newBanner,
      }, { onConflict: 'id' });
    } catch (err) {
      console.error('Supabase direct banner upsert error:', err);
    }
  }

  try {
    const res = await fetch('/api/banners', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-password': adminPassword || 'thalita123',
      },
      body: JSON.stringify(bannerData),
    });
    if (res.ok) {
      const json = await res.json();
      if (Array.isArray(json?.banners)) {
        saveLocalBanners(json.banners);
        return json.banners;
      }
    }
  } catch {
    // server optional
  }

  return updatedBanners;
}

export async function deleteBannerFromStore(
  id: string,
  currentBanners: PromoBannerItem[],
  adminPassword?: string
): Promise<PromoBannerItem[]> {
  const filtered = currentBanners.filter((b) => b.id !== id);
  saveLocalBanners(filtered);

  if (supabase) {
    try {
      await (supabase as any).from('banners').delete().eq('id', id);
    } catch (err) {
      console.error('Supabase direct banner delete error:', err);
    }
  }

  try {
    await fetch(`/api/banners/${id}`, {
      method: 'DELETE',
      headers: {
        'x-admin-password': adminPassword || 'thalita123',
      },
    });
  } catch {
    // server optional
  }

  return filtered;
}

export async function reorderBannersInStore(
  bannerIds: string[],
  currentBanners: PromoBannerItem[],
  adminPassword?: string
): Promise<PromoBannerItem[]> {
  const reordered: PromoBannerItem[] = [];
  for (const id of bannerIds) {
    const found = currentBanners.find((b) => b.id === id);
    if (found) {
      reordered.push({ ...found, order: reordered.length });
    }
  }
  for (const b of currentBanners) {
    if (!reordered.some((r) => r.id === b.id)) {
      reordered.push({ ...b, order: reordered.length });
    }
  }

  saveLocalBanners(reordered);

  if (supabase) {
    try {
      for (let i = 0; i < reordered.length; i++) {
        const b = reordered[i];
        await (supabase as any).from('banners').upsert({
          id: b.id,
          image_url: b.imageUrl,
          title: b.title || null,
          subtitle: b.subtitle || null,
          order_index: i,
          data: { ...b, order: i },
        }, { onConflict: 'id' });
      }
    } catch (err) {
      console.error('Supabase reorder banners error:', err);
    }
  }

  try {
    await fetch('/api/banners/reorder', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-password': adminPassword || 'thalita123',
      },
      body: JSON.stringify({ bannerIds }),
    });
  } catch {
    // server optional
  }

  return reordered;
}

const FOUNDER_PHOTO_CACHE_KEY = 'thalita_founder_photo_v1';

export function getLocalFounderPhoto(): string | null {
  try {
    return window.localStorage.getItem(FOUNDER_PHOTO_CACHE_KEY) || null;
  } catch {
    return null;
  }
}

export function saveLocalFounderPhoto(url: string | null): void {
  try {
    if (url) {
      window.localStorage.setItem(FOUNDER_PHOTO_CACHE_KEY, url);
    } else {
      window.localStorage.removeItem(FOUNDER_PHOTO_CACHE_KEY);
    }
  } catch {
    // ignore quota
  }
}

export async function fetchStoreFounderPhoto(): Promise<string | null> {
  // 1. Try Supabase if configured in client
  if (supabase) {
    try {
      const { data, error } = await (supabase as any)
        .from('site_settings')
        .select('value')
        .eq('key', 'founder_photo')
        .maybeSingle();
      if (!error && data?.value) {
        saveLocalFounderPhoto(data.value);
        return data.value as string;
      }
    } catch (err) {
      // Supabase site_settings table optional
    }
  }

  // 2. Try Server API
  try {
    const res = await fetch('/api/founder-photo');
    if (res.ok) {
      const json = await res.json();
      if (typeof json?.photoUrl === 'string' && json.photoUrl) {
        saveLocalFounderPhoto(json.photoUrl);
        return json.photoUrl;
      }
    }
  } catch {
    // Server not available
  }

  // 3. Fallback to LocalStorage
  return getLocalFounderPhoto();
}

export async function saveFounderPhotoToStore(
  url: string,
  adminPassword?: string
): Promise<string> {
  saveLocalFounderPhoto(url);

  if (supabase) {
    try {
      await (supabase as any).from('site_settings').upsert({
        key: 'founder_photo',
        value: url,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'key' });
    } catch (err) {
      console.warn('Supabase founder photo save error:', err);
    }
  }

  try {
    await fetch('/api/founder-photo', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-password': adminPassword || 'thalita123',
      },
      body: JSON.stringify({ photoUrl: url }),
    });
  } catch {
    // server optional
  }

  return url;
}

export async function removeFounderPhotoFromStore(adminPassword?: string): Promise<void> {
  saveLocalFounderPhoto(null);

  if (supabase) {
    try {
      await (supabase as any).from('site_settings').delete().eq('key', 'founder_photo');
    } catch {
      // ignore
    }
  }

  try {
    await fetch('/api/founder-photo', {
      method: 'DELETE',
      headers: {
        'x-admin-password': adminPassword || 'thalita123',
      },
    });
  } catch {
    // server optional
  }
}

const INSTITUTIONAL_BANNER_CACHE_KEY = 'thalita_institutional_banner_v1';

export function getLocalInstitutionalBanner(): string | null {
  try {
    return window.localStorage.getItem(INSTITUTIONAL_BANNER_CACHE_KEY) || null;
  } catch {
    return null;
  }
}

export function saveLocalInstitutionalBanner(url: string | null): void {
  try {
    if (url) {
      window.localStorage.setItem(INSTITUTIONAL_BANNER_CACHE_KEY, url);
    } else {
      window.localStorage.removeItem(INSTITUTIONAL_BANNER_CACHE_KEY);
    }
  } catch {
    // ignore quota
  }
}

export interface SaveInstitutionalBannerResult {
  url: string;
  savedOnline: boolean;
  source: 'supabase' | 'server' | 'local';
  error?: string;
}

export async function fetchStoreInstitutionalBanner(): Promise<string | null> {
  let supabaseRespondedCleanly = false;

  // 1. Always fetch directly from Supabase first when configured
  if (supabase) {
    // 1a. Primary reliable storage: existing `banners` table with reserved ID
    try {
      const { data, error } = await (supabase as any)
        .from('banners')
        .select('*')
        .eq('id', INSTITUTIONAL_BANNER_ID)
        .maybeSingle();

      if (!error) {
        supabaseRespondedCleanly = true;
        const remoteUrl = data?.image_url || data?.imageUrl || data?.data?.imageUrl;
        if (typeof remoteUrl === 'string' && remoteUrl.trim()) {
          saveLocalInstitutionalBanner(remoteUrl);
          return remoteUrl;
        }
      }
    } catch {
      // try next table
    }

    // 1b. Secondary compatibility: `settings` table
    try {
      const { data, error } = await (supabase as any)
        .from('settings')
        .select('value')
        .eq('key', 'institutional_banner')
        .maybeSingle();
      if (!error && typeof data?.value === 'string' && data.value.trim()) {
        saveLocalInstitutionalBanner(data.value);
        return data.value;
      }
    } catch {
      // optional table
    }

    // 1c. Legacy compatibility: `site_settings` table
    try {
      const { data, error } = await (supabase as any)
        .from('site_settings')
        .select('value')
        .eq('key', 'institutional_banner')
        .maybeSingle();
      if (!error && typeof data?.value === 'string' && data.value.trim()) {
        saveLocalInstitutionalBanner(data.value);
        return data.value;
      }
    } catch {
      // optional table
    }
  }

  // 2. Try Server API (Express backend)
  let serverRespondedCleanly = false;
  try {
    const res = await fetch('/api/institutional-banner', { cache: 'no-store' });
    if (res.ok) {
      serverRespondedCleanly = true;
      const json = await res.json();
      if (typeof json?.imageUrl === 'string' && json.imageUrl.trim()) {
        saveLocalInstitutionalBanner(json.imageUrl);
        return json.imageUrl;
      }
    }
  } catch {
    // Server not available (e.g. static hosting)
  }

  // If online sources responded cleanly with no banner, clear stale local cache
  if (supabaseRespondedCleanly || serverRespondedCleanly) {
    if (supabaseRespondedCleanly && !serverRespondedCleanly) {
      saveLocalInstitutionalBanner(null);
      return null;
    }
    if (supabaseRespondedCleanly && serverRespondedCleanly) {
      saveLocalInstitutionalBanner(null);
      return null;
    }
  }

  // 3. Fallback to LocalStorage only when offline / unconfigured
  return getLocalInstitutionalBanner();
}

export async function saveInstitutionalBannerToStore(
  url: string,
  adminPassword?: string
): Promise<SaveInstitutionalBannerResult> {
  // Always update local cache immediately for instant preview
  saveLocalInstitutionalBanner(url);

  let savedToSupabase = false;
  let savedToServer = false;
  let lastError = '';

  // 1. Save directly to Supabase when configured
  if (supabase) {
    // 1a. Primary: existing `banners` table with reserved ID `institutional-banner`
    try {
      const payload = {
        id: INSTITUTIONAL_BANNER_ID,
        image_url: url,
        title: INSTITUTIONAL_BANNER_TITLE,
        subtitle: 'Banner Institucional • Quem Somos',
        order_index: -1,
        data: {
          id: INSTITUTIONAL_BANNER_ID,
          imageUrl: url,
          title: INSTITUTIONAL_BANNER_TITLE,
          type: 'institutional',
          updatedAt: new Date().toISOString(),
        },
      };

      const { error } = await (supabase as any)
        .from('banners')
        .upsert(payload, { onConflict: 'id' });

      if (!error) {
        savedToSupabase = true;
      } else {
        // Retry with minimal columns in case `data` or `subtitle` columns differ
        const { error: retryErr } = await (supabase as any)
          .from('banners')
          .upsert(
            {
              id: INSTITUTIONAL_BANNER_ID,
              image_url: url,
              title: INSTITUTIONAL_BANNER_TITLE,
            },
            { onConflict: 'id' }
          );
        if (!retryErr) {
          savedToSupabase = true;
        } else {
          lastError = retryErr.message || error.message || 'Erro ao gravar no Supabase (tabela banners).';
        }
      }
    } catch (err: any) {
      lastError = err?.message || 'Falha de conexão com Supabase.';
    }

    // 1b. Secondary mirror: `settings` table (if it exists)
    try {
      const { error: settingsErr } = await (supabase as any)
        .from('settings')
        .upsert(
          {
            key: 'institutional_banner',
            value: url,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'key' }
        );
      if (!settingsErr) {
        savedToSupabase = true;
      }
    } catch {
      // optional table
    }

    // 1c. Legacy mirror: `site_settings` table (if it exists)
    try {
      const { error: siteSettingsErr } = await (supabase as any)
        .from('site_settings')
        .upsert(
          {
            key: 'institutional_banner',
            value: url,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'key' }
        );
      if (!siteSettingsErr) {
        savedToSupabase = true;
      }
    } catch {
      // optional table
    }
  }

  // 2. Also sync with server API (/api/institutional-banner)
  try {
    const res = await fetch('/api/institutional-banner', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-password': adminPassword || 'thalita123',
      },
      body: JSON.stringify({ imageUrl: url }),
    });
    if (res.ok) {
      savedToServer = true;
    } else if (!savedToSupabase && !lastError) {
      const errJson = await res.json().catch(() => ({}));
      lastError = errJson?.error || 'Erro ao salvar no servidor.';
    }
  } catch {
    // server optional on static deploy
  }

  if (savedToSupabase) {
    return { url, savedOnline: true, source: 'supabase' };
  }
  if (savedToServer) {
    return { url, savedOnline: true, source: 'server' };
  }
  return {
    url,
    savedOnline: false,
    source: 'local',
    error: lastError || undefined,
  };
}

export async function removeInstitutionalBannerFromStore(adminPassword?: string): Promise<void> {
  saveLocalInstitutionalBanner(null);

  if (supabase) {
    try {
      await (supabase as any).from('banners').delete().eq('id', INSTITUTIONAL_BANNER_ID);
    } catch {
      // ignore
    }
    try {
      await (supabase as any).from('settings').delete().eq('key', 'institutional_banner');
    } catch {
      // ignore
    }
    try {
      await (supabase as any).from('site_settings').delete().eq('key', 'institutional_banner');
    } catch {
      // ignore
    }
  }

  try {
    await fetch('/api/institutional-banner', {
      method: 'DELETE',
      headers: {
        'x-admin-password': adminPassword || 'thalita123',
      },
    });
  } catch {
    // server optional
  }
}

const TESTIMONIALS_CACHE_KEY = 'thalita_store_testimonials_v1';

function parseTestimonialsList(raw: unknown): Testimonial[] | null {
  if (!raw) return null;
  let candidate: unknown = raw;
  if (typeof raw === 'string') {
    try {
      candidate = JSON.parse(raw);
    } catch {
      return null;
    }
  }
  if (Array.isArray(candidate) && candidate.length > 0) {
    return candidate as Testimonial[];
  }
  if (candidate && typeof candidate === 'object' && Array.isArray((candidate as any).items)) {
    return (candidate as any).items as Testimonial[];
  }
  return null;
}

export function getLocalTestimonials(): Testimonial[] {
  try {
    const raw = window.localStorage.getItem(TESTIMONIALS_CACHE_KEY);
    const parsed = parseTestimonialsList(raw);
    if (parsed && parsed.length > 0) return parsed;
  } catch {
    // ignore
  }
  return DEFAULT_TESTIMONIALS;
}

export function saveLocalTestimonials(testimonials: Testimonial[]): void {
  try {
    window.localStorage.setItem(TESTIMONIALS_CACHE_KEY, JSON.stringify(testimonials));
  } catch {
    // ignore quota
  }
}

export async function fetchStoreTestimonials(): Promise<Testimonial[]> {
  // 1. Try Supabase if configured
  if (supabase) {
    try {
      const { data, error } = await (supabase as any)
        .from('banners')
        .select('*')
        .eq('id', TESTIMONIALS_ROW_ID)
        .maybeSingle();
      if (!error && data) {
        const parsed =
          parseTestimonialsList(data?.data?.items) ||
          parseTestimonialsList(data?.data) ||
          parseTestimonialsList(data?.subtitle);
        if (parsed && parsed.length > 0) {
          saveLocalTestimonials(parsed);
          return parsed;
        }
      }
    } catch {
      // fallback
    }

    try {
      const { data, error } = await (supabase as any)
        .from('settings')
        .select('value')
        .eq('key', 'testimonials')
        .maybeSingle();
      if (!error && data?.value) {
        const parsed = parseTestimonialsList(data.value);
        if (parsed && parsed.length > 0) {
          saveLocalTestimonials(parsed);
          return parsed;
        }
      }
    } catch {
      // optional
    }
  }

  // 2. Try Server API
  try {
    const res = await fetch('/api/testimonials', { cache: 'no-store' });
    if (res.ok) {
      const json = await res.json();
      const parsed = parseTestimonialsList(json?.testimonials);
      if (parsed && parsed.length > 0) {
        saveLocalTestimonials(parsed);
        return parsed;
      }
    }
  } catch {
    // optional
  }

  // 3. Fallback to LocalStorage / defaults
  return getLocalTestimonials();
}

export async function saveTestimonialsToStore(
  testimonials: Testimonial[],
  adminPassword?: string
): Promise<{ testimonials: Testimonial[]; savedOnline: boolean }> {
  saveLocalTestimonials(testimonials);

  let savedToSupabase = false;
  let savedToServer = false;

  if (supabase) {
    const serialized = JSON.stringify(testimonials);
    try {
      const { error } = await (supabase as any).from('banners').upsert(
        {
          id: TESTIMONIALS_ROW_ID,
          image_url: 'testimonials',
          title: TESTIMONIALS_ROW_TITLE,
          subtitle: serialized,
          order_index: -2,
          data: {
            id: TESTIMONIALS_ROW_ID,
            title: TESTIMONIALS_ROW_TITLE,
            items: testimonials,
            updatedAt: new Date().toISOString(),
          },
        },
        { onConflict: 'id' }
      );
      if (!error) {
        savedToSupabase = true;
      }
    } catch {
      // try settings
    }

    try {
      const { error } = await (supabase as any).from('settings').upsert(
        {
          key: 'testimonials',
          value: serialized,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'key' }
      );
      if (!error) {
        savedToSupabase = true;
      }
    } catch {
      // optional
    }
  }

  try {
    const res = await fetch('/api/testimonials', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-password': adminPassword || 'thalita123',
      },
      body: JSON.stringify({ testimonials }),
    });
    if (res.ok) {
      savedToServer = true;
    }
  } catch {
    // optional
  }

  return {
    testimonials,
    savedOnline: savedToSupabase || savedToServer,
  };
}



