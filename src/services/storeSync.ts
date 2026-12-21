import { createClient } from '@supabase/supabase-js';
import { INITIAL_PRODUCTS } from '../data/initialProducts.ts';
import type { Product } from '../types.ts';
import type { PromoBannerItem } from '../components/ImageBannerManager.tsx';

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

export async function fetchStoreBanners(): Promise<PromoBannerItem[]> {
  // 1. Try Supabase if configured in client
  if (supabase) {
    try {
      const { data, error } = await (supabase as any)
        .from('banners')
        .select('*')
        .order('order_index', { ascending: true });
      if (!error && Array.isArray(data)) {
        const remote = data.map((row: any, idx: number) => row.data || {
          id: row.id,
          imageUrl: row.image_url || row.imageUrl,
          title: row.title || undefined,
          subtitle: row.subtitle || undefined,
          order: row.order_index ?? idx,
        }) as PromoBannerItem[];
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
        saveLocalBanners(json.banners);
        return json.banners;
      }
    }
  } catch {
    // Server not available
  }

  // 3. Fallback to LocalStorage
  return getLocalBanners();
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

export async function fetchStoreInstitutionalBanner(): Promise<string | null> {
  // 1. Try Supabase if configured in client
  if (supabase) {
    try {
      const { data, error } = await (supabase as any)
        .from('site_settings')
        .select('value')
        .eq('key', 'institutional_banner')
        .maybeSingle();
      if (!error && data?.value) {
        saveLocalInstitutionalBanner(data.value);
        return data.value as string;
      }
    } catch {
      // Supabase site_settings table optional
    }
  }

  // 2. Try Server API
  try {
    const res = await fetch('/api/institutional-banner');
    if (res.ok) {
      const json = await res.json();
      if (typeof json?.imageUrl === 'string' && json.imageUrl) {
        saveLocalInstitutionalBanner(json.imageUrl);
        return json.imageUrl;
      }
    }
  } catch {
    // Server not available
  }

  // 3. Fallback to LocalStorage
  return getLocalInstitutionalBanner();
}

export async function saveInstitutionalBannerToStore(
  url: string,
  adminPassword?: string
): Promise<string> {
  saveLocalInstitutionalBanner(url);

  if (supabase) {
    try {
      await (supabase as any).from('site_settings').upsert({
        key: 'institutional_banner',
        value: url,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'key' });
    } catch (err) {
      console.warn('Supabase institutional banner save error:', err);
    }
  }

  try {
    await fetch('/api/institutional-banner', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-password': adminPassword || 'thalita123',
      },
      body: JSON.stringify({ imageUrl: url }),
    });
  } catch {
    // server optional
  }

  return url;
}

export async function removeInstitutionalBannerFromStore(adminPassword?: string): Promise<void> {
  saveLocalInstitutionalBanner(null);

  if (supabase) {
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


