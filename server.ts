import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { INITIAL_PRODUCTS } from './src/data/initialProducts.ts';
import { SKILL_CATEGORIES } from './src/types.ts';
import type { Product, SkillCategory } from './src/types.ts';

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '';
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_KEY || process.env.VITE_SUPABASE_ANON_KEY || '';

let supabase: ReturnType<typeof createClient> | null = null;
if (SUPABASE_URL && SUPABASE_KEY) {
  try {
    supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
    console.log('Supabase client connected successfully.');
  } catch (err) {
    console.error('Supabase initialization error:', err);
  }
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, 'data');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const BANNERS_FILE = path.join(DATA_DIR, 'banners.json');
const FOUNDER_PHOTO_FILE = path.join(DATA_DIR, 'founder-photo.json');
const INSTITUTIONAL_BANNER_FILE = path.join(DATA_DIR, 'institutional-banner.json');
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'thalita123';
const PORT = Number(process.env.PORT) || 3000;

export interface PromoBanner {
  id: string;
  imageUrl: string;
  title?: string;
  subtitle?: string;
  order?: number;
}

const INITIAL_BANNERS: PromoBanner[] = [];

async function fetchFounderPhoto(): Promise<string | null> {
  let localPhoto: string | null = null;
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (fs.existsSync(FOUNDER_PHOTO_FILE)) {
    try {
      const raw = fs.readFileSync(FOUNDER_PHOTO_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (typeof parsed?.photoUrl === 'string') {
        localPhoto = parsed.photoUrl;
      }
    } catch {
      // ignore
    }
  }

  if (supabase) {
    try {
      const { data, error } = await (supabase as any)
        .from('site_settings')
        .select('value')
        .eq('key', 'founder_photo')
        .maybeSingle();
      if (!error && data?.value) {
        return data.value as string;
      }
    } catch {
      // Supabase site_settings table optional
    }
  }

  return localPhoto;
}

async function saveFounderPhoto(photoUrl: string | null): Promise<void> {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(
    FOUNDER_PHOTO_FILE,
    JSON.stringify({ photoUrl, updatedAt: new Date().toISOString() }, null, 2),
    'utf-8'
  );

  if (supabase) {
    try {
      await (supabase as any).from('site_settings').upsert({
        key: 'founder_photo',
        value: photoUrl,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'key' });
    } catch {
      // Supabase site_settings optional
    }
  }
}

const INSTITUTIONAL_BANNER_ID = 'institutional-banner';
const INSTITUTIONAL_BANNER_TITLE = 'INSTITUTIONAL_BANNER';

async function fetchInstitutionalBanner(): Promise<string | null> {
  let localBanner: string | null = null;
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (fs.existsSync(INSTITUTIONAL_BANNER_FILE)) {
    try {
      const raw = fs.readFileSync(INSTITUTIONAL_BANNER_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (typeof parsed?.imageUrl === 'string' && parsed.imageUrl.trim()) {
        localBanner = parsed.imageUrl;
      }
    } catch {
      // ignore
    }
  }

  if (supabase) {
    // 1. Primary: existing `banners` table with reserved ID
    try {
      const { data, error } = await (supabase as any)
        .from('banners')
        .select('*')
        .eq('id', INSTITUTIONAL_BANNER_ID)
        .maybeSingle();
      if (!error) {
        const remoteUrl = data?.image_url || data?.imageUrl || data?.data?.imageUrl;
        if (typeof remoteUrl === 'string' && remoteUrl.trim()) {
          return remoteUrl;
        }
      }
    } catch {
      // continue to fallback tables
    }

    // 2. Secondary: `settings` table
    try {
      const { data, error } = await (supabase as any)
        .from('settings')
        .select('value')
        .eq('key', 'institutional_banner')
        .maybeSingle();
      if (!error && typeof data?.value === 'string' && data.value.trim()) {
        return data.value;
      }
    } catch {
      // optional table
    }

    // 3. Legacy: `site_settings` table
    try {
      const { data, error } = await (supabase as any)
        .from('site_settings')
        .select('value')
        .eq('key', 'institutional_banner')
        .maybeSingle();
      if (!error && typeof data?.value === 'string' && data.value.trim()) {
        return data.value;
      }
    } catch {
      // optional table
    }
  }

  return localBanner;
}

async function saveInstitutionalBanner(imageUrl: string | null): Promise<void> {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(
    INSTITUTIONAL_BANNER_FILE,
    JSON.stringify({ imageUrl, updatedAt: new Date().toISOString() }, null, 2),
    'utf-8'
  );

  if (supabase) {
    if (imageUrl) {
      // 1. Primary: existing `banners` table with reserved ID
      try {
        const { error } = await (supabase as any).from('banners').upsert({
          id: INSTITUTIONAL_BANNER_ID,
          image_url: imageUrl,
          title: INSTITUTIONAL_BANNER_TITLE,
          subtitle: 'Banner Institucional • Quem Somos',
          order_index: -1,
          data: {
            id: INSTITUTIONAL_BANNER_ID,
            imageUrl,
            title: INSTITUTIONAL_BANNER_TITLE,
            type: 'institutional',
            updatedAt: new Date().toISOString(),
          },
        }, { onConflict: 'id' });
        if (error) {
          await (supabase as any).from('banners').upsert({
            id: INSTITUTIONAL_BANNER_ID,
            image_url: imageUrl,
            title: INSTITUTIONAL_BANNER_TITLE,
          }, { onConflict: 'id' });
        }
      } catch (err) {
        console.error('Supabase save institutional banner error:', err);
      }

      // 2. Mirror to `settings` if present
      try {
        await (supabase as any).from('settings').upsert({
          key: 'institutional_banner',
          value: imageUrl,
          updated_at: new Date().toISOString(),
        }, { onConflict: 'key' });
      } catch {
        // optional
      }

      // 3. Mirror to `site_settings` if present
      try {
        await (supabase as any).from('site_settings').upsert({
          key: 'institutional_banner',
          value: imageUrl,
          updated_at: new Date().toISOString(),
        }, { onConflict: 'key' });
      } catch {
        // optional
      }
    } else {
      try {
        await (supabase as any).from('banners').delete().eq('id', INSTITUTIONAL_BANNER_ID);
      } catch {
        // optional
      }
      try {
        await (supabase as any).from('settings').delete().eq('key', 'institutional_banner');
      } catch {
        // optional
      }
      try {
        await (supabase as any).from('site_settings').delete().eq('key', 'institutional_banner');
      } catch {
        // optional
      }
    }
  }
}

const TESTIMONIALS_FILE = path.join(DATA_DIR, 'testimonials.json');
const TESTIMONIALS_ROW_ID = 'store-testimonials';
const TESTIMONIALS_ROW_TITLE = 'STORE_TESTIMONIALS';

const DEFAULT_TESTIMONIALS = [
  {
    id: 'test-1',
    roleTag: 'Mãe Atípica',
    name: 'Camila S.',
    role: 'Mãe do Lucas, 4 anos',
    text: 'O fichário PECS mudou a nossa rotina aqui em casa! Material super resistente, plastificado e feito com muito capricho.',
    rating: 5,
  },
  {
    id: 'test-2',
    roleTag: 'Clínica / Fonoaudióloga',
    name: 'Dra. Fernanda R.',
    role: 'Fonoaudióloga Infantil',
    text: 'Uso os recursos da Thalita nos atendimentos da clínica. As crianças amam as cores e a durabilidade do velcro é excelente!',
    rating: 5,
  },
  {
    id: 'test-3',
    roleTag: 'Professora AEE',
    name: 'Prof. Mariana L.',
    role: 'Educação Especial',
    text: 'Chegou tudo perfeitamente embalado e personalizado com o nome. Facilita demais o trabalho em sala de aula!',
    rating: 5,
  },
];

async function fetchTestimonials(): Promise<any[]> {
  let localItems = DEFAULT_TESTIMONIALS;
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (fs.existsSync(TESTIMONIALS_FILE)) {
    try {
      const raw = fs.readFileSync(TESTIMONIALS_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        localItems = parsed;
      }
    } catch {
      // ignore
    }
  }

  if (supabase) {
    try {
      const { data, error } = await (supabase as any)
        .from('banners')
        .select('*')
        .eq('id', TESTIMONIALS_ROW_ID)
        .maybeSingle();
      if (!error && data) {
        if (Array.isArray(data?.data?.items) && data.data.items.length > 0) {
          return data.data.items;
        }
        if (typeof data?.subtitle === 'string') {
          const parsed = JSON.parse(data.subtitle);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      }
    } catch {
      // optional
    }

    try {
      const { data, error } = await (supabase as any)
        .from('settings')
        .select('value')
        .eq('key', 'testimonials')
        .maybeSingle();
      if (!error && typeof data?.value === 'string') {
        const parsed = JSON.parse(data.value);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // optional
    }
  }

  return localItems;
}

async function saveTestimonials(items: any[]): Promise<void> {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(TESTIMONIALS_FILE, JSON.stringify(items, null, 2), 'utf-8');

  if (supabase) {
    const serialized = JSON.stringify(items);
    try {
      await (supabase as any).from('banners').upsert({
        id: TESTIMONIALS_ROW_ID,
        image_url: 'testimonials',
        title: TESTIMONIALS_ROW_TITLE,
        subtitle: serialized,
        order_index: -2,
        data: {
          id: TESTIMONIALS_ROW_ID,
          title: TESTIMONIALS_ROW_TITLE,
          items,
          updatedAt: new Date().toISOString(),
        },
      }, { onConflict: 'id' });
    } catch {
      // optional
    }

    try {
      await (supabase as any).from('settings').upsert({
        key: 'testimonials',
        value: serialized,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'key' });
    } catch {
      // optional
    }
  }
}

async function fetchBanners(): Promise<PromoBanner[]> {
  const isPromoBanner = (item: any) =>
    item?.id !== INSTITUTIONAL_BANNER_ID &&
    item?.title !== INSTITUTIONAL_BANNER_TITLE &&
    item?.id !== TESTIMONIALS_ROW_ID &&
    item?.title !== TESTIMONIALS_ROW_TITLE;

  let localBanners = INITIAL_BANNERS;
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (fs.existsSync(BANNERS_FILE)) {
    try {
      const raw = fs.readFileSync(BANNERS_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        localBanners = (parsed as PromoBanner[]).filter(isPromoBanner);
      }
    } catch {
      // ignore
    }
  }

  if (supabase) {
    try {
      const { data, error } = await supabase.from('banners').select('*').order('order_index', { ascending: true });
      if (!error && Array.isArray(data)) {
        return data
          .filter(isPromoBanner)
          .map((row: any) => row.data || {
            id: row.id,
            imageUrl: row.image_url || row.imageUrl,
            title: row.title || undefined,
            subtitle: row.subtitle || undefined,
            order: row.order_index,
          })
          .filter(isPromoBanner) as PromoBanner[];
      }
    } catch (err) {
      console.error('Supabase fetch banners error:', err);
    }
  }
  return localBanners;
}

async function saveBanners(banners: PromoBanner[]): Promise<void> {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(BANNERS_FILE, JSON.stringify(banners, null, 2), 'utf-8');

  if (supabase) {
    try {
      for (let i = 0; i < banners.length; i++) {
        const b = banners[i];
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
      console.error('Supabase save banners error:', err);
    }
  }
}

async function deleteBannerFromDb(id: string): Promise<void> {
  if (supabase) {
    try {
      await (supabase as any).from('banners').delete().eq('id', id);
    } catch (err) {
      console.error('Supabase delete banner error:', err);
    }
  }
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

async function fetchProducts(): Promise<Product[]> {
  let localProducts = INITIAL_PRODUCTS;
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(PRODUCTS_FILE)) {
    fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(INITIAL_PRODUCTS, null, 2), 'utf-8');
  } else {
    try {
      const raw = fs.readFileSync(PRODUCTS_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        localProducts = parsed as Product[];
      }
    } catch {
      // ignore
    }
  }

  if (supabase) {
    try {
      const { data, error } = await (supabase as any).from('products').select('*');
      if (!error && Array.isArray(data) && data.length > 0) {
        const remote = data.map((row: any) => row.data || row) as Product[];
        return remote;
      }
    } catch (err) {
      console.error('Supabase fetch products error:', err);
    }
  }
  return localProducts;
}

async function saveProducts(products: Product[]): Promise<void> {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2), 'utf-8');

  if (supabase) {
    try {
      for (const p of products) {
        await (supabase as any).from('products').upsert({
          id: p.id,
          name: p.name,
          category: p.category,
          price: p.price,
          description: p.description,
          pedagogical_objective: p.pedagogicalObjective,
          finish_details: p.finishDetails,
          allow_personalization: p.allowPersonalization,
          image_url: p.imageUrl || null,
          illustration_key: p.illustrationKey || null,
          data: p,
        }, { onConflict: 'id' });
      }
    } catch (err) {
      console.error('Supabase save products error:', err);
    }
  }
}

async function deleteProductFromDb(id: string): Promise<void> {
  if (supabase) {
    try {
      await (supabase as any).from('products').delete().eq('id', id);
    } catch (err) {
      console.error('Supabase delete product error:', err);
    }
  }
}

function isValidCategory(value: unknown): value is SkillCategory {
  return (
    typeof value === 'string' &&
    ((SKILL_CATEGORIES as string[]).includes(value) ||
      [
        'Cognição',
        'Linguagem',
        'Coordenação motora',
        'Sócio emocional',
        'Ciências',
        'Rotinas para Autistas',
      ].includes(value))
  );
}

function isAuthorized(req: Request): boolean {
  const headerPassword = req.header('x-admin-password') || '';
  return headerPassword === ADMIN_PASSWORD;
}

async function startServer() {
  await fetchProducts();

  const app = express();
  app.use(express.json({ limit: '25mb' }));

  app.get('/api/products', async (_req: Request, res: Response) => {
    try {
      const products = await fetchProducts();
      res.json({ products });
    } catch (err) {
      res.status(500).json({ error: 'Erro ao buscar produtos.' });
    }
  });

  app.get('/api/banners', async (_req: Request, res: Response) => {
    try {
      const banners = await fetchBanners();
      res.json({ banners });
    } catch (err) {
      res.status(500).json({ error: 'Erro ao buscar banners.' });
    }
  });

  app.post('/api/admin/login', (req: Request, res: Response) => {
    const password = typeof req.body?.password === 'string' ? req.body.password.trim() : '';
    if (password === ADMIN_PASSWORD) {
      res.json({ ok: true });
      return;
    }
    res.status(401).json({ ok: false, error: 'Senha incorreta. Tente novamente.' });
  });

  app.post('/api/products', async (req: Request, res: Response) => {
    if (!isAuthorized(req)) {
      res.status(401).json({ error: 'Acesso não autorizado.' });
      return;
    }

    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const category = req.body?.category;
    const price = Number(req.body?.price);
    const description = typeof req.body?.description === 'string' ? req.body.description.trim() : '';
    const pedagogicalObjective =
      typeof req.body?.pedagogicalObjective === 'string' && req.body.pedagogicalObjective.trim()
        ? req.body.pedagogicalObjective.trim()
        : 'Recurso pedagógico plastificado para estimular o desenvolvimento infantil de forma lúdica e prática.';
    const finishDetails =
      typeof req.body?.finishDetails === 'string' && req.body.finishDetails.trim()
        ? req.body.finishDetails.trim()
        : 'Material plastificado resistente em Polaseal com cantos arredondados e alta durabilidade.';
    const allowPersonalization = Boolean(req.body?.allowPersonalization);
    const imageUrl = typeof req.body?.imageUrl === 'string' ? req.body.imageUrl.trim() : '';
    const illustrationKey =
      typeof req.body?.illustrationKey === 'string' ? req.body.illustrationKey : undefined;

    if (!name || !isValidCategory(category) || !Number.isFinite(price) || price <= 0 || !description) {
      res.status(400).json({ error: 'Preencha nome, categoria válida, preço maior que zero e descrição.' });
      return;
    }

    const products = await fetchProducts();
    const newProduct: Product = {
      id: `prod-${crypto.randomUUID().slice(0, 8)}`,
      name,
      category,
      price: Math.round(price * 100) / 100,
      description,
      pedagogicalObjective,
      finishDetails,
      allowPersonalization,
      ...(imageUrl ? { imageUrl } : {}),
      ...(illustrationKey && !imageUrl ? { illustrationKey: illustrationKey as Product['illustrationKey'] } : {}),
    };

    const updated = [newProduct, ...products];
    await saveProducts(updated);
    res.status(201).json({ product: newProduct, products: updated });
  });

  app.put('/api/products/:id', async (req: Request, res: Response) => {
    if (!isAuthorized(req)) {
      res.status(401).json({ error: 'Acesso não autorizado.' });
      return;
    }

    const id = req.params.id;
    const products = await fetchProducts();
    const index = products.findIndex((p) => p.id === id);

    if (index === -1) {
      res.status(404).json({ error: 'Produto não encontrado.' });
      return;
    }

    const existing = products[index];
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : existing.name;
    const category = req.body?.category !== undefined ? req.body.category : existing.category;
    const price = req.body?.price !== undefined ? Number(req.body.price) : existing.price;
    const description =
      typeof req.body?.description === 'string' ? req.body.description.trim() : existing.description;
    const pedagogicalObjective =
      typeof req.body?.pedagogicalObjective === 'string'
        ? req.body.pedagogicalObjective.trim()
        : existing.pedagogicalObjective;
    const finishDetails =
      typeof req.body?.finishDetails === 'string'
        ? req.body.finishDetails.trim()
        : existing.finishDetails;
    const allowPersonalization =
      req.body?.allowPersonalization !== undefined
        ? Boolean(req.body.allowPersonalization)
        : existing.allowPersonalization;

    let imageUrl = existing.imageUrl;
    if (typeof req.body?.imageUrl === 'string') {
      imageUrl = req.body.imageUrl.trim() || undefined;
    }

    if (!name || !isValidCategory(category) || !Number.isFinite(price) || price <= 0 || !description) {
      res.status(400).json({ error: 'Dados inválidos para atualizar o produto.' });
      return;
    }

    const updatedProduct: Product = {
      ...existing,
      name,
      category,
      price: Math.round(price * 100) / 100,
      description,
      pedagogicalObjective,
      finishDetails,
      allowPersonalization,
      imageUrl,
    };

    const updated = [...products];
    updated[index] = updatedProduct;
    await saveProducts(updated);
    res.json({ product: updatedProduct, products: updated });
  });

  app.delete('/api/products/:id', async (req: Request, res: Response) => {
    if (!isAuthorized(req)) {
      res.status(401).json({ error: 'Acesso não autorizado.' });
      return;
    }

    const id = req.params.id;
    const products = await fetchProducts();
    const updated = products.filter((p) => p.id !== id);
    if (updated.length === products.length) {
      res.status(404).json({ error: 'Produto não encontrado.' });
      return;
    }

    await saveProducts(updated);
    await deleteProductFromDb(id);
    res.json({ products: updated });
  });

  app.post('/api/admin/analyze-photo', async (req: Request, res: Response) => {
    if (!isAuthorized(req)) {
      res.status(401).json({ error: 'Acesso não autorizado.' });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({ error: 'Chave GEMINI_API_KEY não configurada no ambiente.' });
      return;
    }

    const imageDataUrl = typeof req.body?.imageDataUrl === 'string' ? req.body.imageDataUrl : '';
    const fileName = typeof req.body?.fileName === 'string' ? req.body.fileName : 'foto.jpg';

    const match = imageDataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (!match) {
      res.status(400).json({ error: 'Formato de imagem inválido.' });
      return;
    }

    const mimeType = match[1];
    const base64Data = match[2];
    const products = await fetchProducts();

    const catalogSummary = products
      .map(
        (p: Product) =>
          `- ID: "${p.id}" | Nome: "${p.name}" | Categoria: "${p.category}" | Descrição: "${p.description}"`
      )
      .join('\n');

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-2.5-flash',
        store: false,
        system_instruction:
          'Você é uma especialista em materiais pedagógicos plastificados da loja "Thalita Criativa • Recursos Pedagógicos", voltados para crianças autistas (TEA), pais, escolas, fonoaudiólogos e terapeutas. ' +
          'Analise a imagem enviada e compare com o catálogo atual da loja. ' +
          'Se a foto mostrar claramente um dos produtos já existentes no catálogo (por exemplo: quadro de rotina visual, prancha de comunicação alternativa, bingo das sílabas, aprendendo meu nome, pareamento de sombras, números 1 ao 20, primeiras 100 palavras, estímulo de fala, escrevendo letras cursiva/bastão, traçados e labirintos, monstrinhos das emoções, baralho das expressões, animais da fazenda, estações do ano/clima/corpo humano), informe o ID exato em matchedProductId. ' +
          'Se a foto mostrar um recurso pedagógico novo que NÃO corresponde claramente a nenhum produto da lista (ex: relógio educativo, quebra-cabeça diferente, vogais, formas geométricas, etc.), deixe matchedProductId como string vazia "" e preencha um título acolhedor, descrição pedagógica clara e a categoria exata entre as 7 habilidades permitidas.',
        input: [
          {
            type: 'image',
            mime_type: mimeType,
            data: base64Data,
          },
          {
            type: 'text',
            text:
              `Nome do arquivo original: ${fileName}\n\n` +
              `Catálogo atual da loja:\n${catalogSummary}\n\n` +
              'Retorne apenas JSON válido conforme o schema solicitado.',
          },
        ],
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              matchedProductId: {
                type: 'string',
                description:
                  'ID exato do produto correspondente no catálogo, ou string vazia "" se for um recurso novo.',
              },
              confidence: {
                type: 'string',
                enum: ['alta', 'media', 'baixa'],
                description: 'Nível de confiança da identificação visual.',
              },
              reason: {
                type: 'string',
                description:
                  'Explicação curta em português do que aparece na foto e por que foi encaixada ou considerada nova.',
              },
              suggestedName: {
                type: 'string',
                description: 'Nome sugerido em português para o recurso pedagógico.',
              },
              suggestedCategory: {
                type: 'string',
                enum: [
                  'Alfabetização',
                  'Autismo / TEA',
                  'Rotina Visual',
                  'Coordenação Motora',
                  'Pareamento',
                  'Cores e Formas',
                  'Vida Diária (AVDs)',
                  'Inglês Lúdico',
                  'Materiais em PDF',
                ],
                description: 'Uma das categorias oficiais da loja.',
              },
              suggestedDescription: {
                type: 'string',
                description:
                  'Descrição pedagógica acolhedora (1 a 2 frases) explicando o benefício do material plastificado.',
              },
              suggestedObjective: {
                type: 'string',
                description:
                  'Objetivo pedagógico detalhado em português para exibir nos detalhes do produto.',
              },
            },
            required: [
              'matchedProductId',
              'confidence',
              'reason',
              'suggestedName',
              'suggestedCategory',
              'suggestedDescription',
              'suggestedObjective',
            ],
          },
        },
      });

      const rawText = interaction.output_text?.trim() || '{}';
      const parsed = JSON.parse(rawText) as {
        matchedProductId?: string;
        confidence?: 'alta' | 'media' | 'baixa';
        reason?: string;
        suggestedName?: string;
        suggestedCategory?: string;
        suggestedDescription?: string;
        suggestedObjective?: string;
      };

      const matchedId =
        typeof parsed.matchedProductId === 'string' &&
        products.some((p) => p.id === parsed.matchedProductId)
          ? parsed.matchedProductId
          : null;

      const suggestedCategory: SkillCategory = isValidCategory(parsed.suggestedCategory)
        ? parsed.suggestedCategory
        : 'Cognição';

      res.json({
        analysis: {
          matchedProductId: matchedId,
          confidence: parsed.confidence || 'media',
          reason:
            parsed.reason?.trim() ||
            (matchedId
              ? 'Imagem compatível com recurso já cadastrado na vitrine.'
              : 'Novo recurso pedagógico identificado na foto.'),
          suggestedName: parsed.suggestedName?.trim() || 'Novo Recurso Pedagógico Plastificado',
          suggestedCategory,
          suggestedDescription:
            parsed.suggestedDescription?.trim() ||
            'Material pedagógico plastificado resistente feito com carinho para estimular o aprendizado e a autonomia.',
          suggestedObjective:
            parsed.suggestedObjective?.trim() ||
            'Recurso visual e tátil plastificado para apoiar pais, professores e terapeutas no desenvolvimento infantil.',
        },
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Erro ao analisar imagem com Gemini.';
      console.error('Gemini analyze-photo error:', message);
      res.status(502).json({
        error: `Falha na análise com IA: ${message}`,
      });
    }
  });

  app.post('/api/admin/batch-import', async (req: Request, res: Response) => {
    if (!isAuthorized(req)) {
      res.status(401).json({ error: 'Acesso não autorizado.' });
      return;
    }

    const items = Array.isArray(req.body?.items) ? req.body.items : [];
    if (items.length === 0) {
      res.status(400).json({ error: 'Nenhum item enviado para publicação.' });
      return;
    }

    const currentProducts = await fetchProducts();
    const updatedProducts = [...currentProducts];
    const createdProducts: Product[] = [];
    let replacedCount = 0;

    for (const item of items) {
      const imageUrl = typeof item?.imageUrl === 'string' ? item.imageUrl.trim() : '';
      if (!imageUrl) continue;

      if (item?.action === 'replace' && typeof item?.targetProductId === 'string') {
        const idx = updatedProducts.findIndex((p) => p.id === item.targetProductId);
        if (idx !== -1) {
          const existing = updatedProducts[idx];
          const nextName =
            typeof item?.name === 'string' && item.name.trim() ? item.name.trim() : existing.name;
          const nextPrice = Number(item?.price);
          updatedProducts[idx] = {
            ...existing,
            name: nextName,
            price:
              Number.isFinite(nextPrice) && nextPrice > 0
                ? Math.round(nextPrice * 100) / 100
                : existing.price,
            imageUrl,
          };
          replacedCount += 1;
          continue;
        }
      }

      const name =
        typeof item?.name === 'string' && item.name.trim()
          ? item.name.trim()
          : 'Novo Recurso Pedagógico Plastificado';
      const category: SkillCategory = isValidCategory(item?.category) ? item.category : 'Cognição';
      const parsedPrice = Number(item?.price);
      const price =
        Number.isFinite(parsedPrice) && parsedPrice > 0
          ? Math.round(parsedPrice * 100) / 100
          : 45.0;
      const description =
        typeof item?.description === 'string' && item.description.trim()
          ? item.description.trim()
          : 'Material pedagógico plastificado resistente feito com carinho para estimular o aprendizado.';
      const pedagogicalObjective =
        typeof item?.pedagogicalObjective === 'string' && item.pedagogicalObjective.trim()
          ? item.pedagogicalObjective.trim()
          : 'Estimula habilidades cognitivas, atenção e autonomia de forma lúdica e acessível.';

      createdProducts.push({
        id: `prod-${crypto.randomUUID().slice(0, 8)}`,
        name,
        category,
        price,
        description,
        pedagogicalObjective,
        finishDetails:
          'Material plastificado resistente em Polaseal com cantos arredondados e acabamento durável.',
        allowPersonalization: true,
        imageUrl,
      });
    }

    const finalProducts = [...createdProducts, ...updatedProducts];
    saveProducts(finalProducts);

    res.json({
      products: finalProducts,
      replacedCount,
      createdCount: createdProducts.length,
    });
  });

  // Promotional Banners Endpoints
  app.get('/api/banners', async (_req: Request, res: Response) => {
    try {
      const banners = await fetchBanners();
      res.json({ banners });
    } catch (err) {
      res.status(500).json({ error: 'Erro ao buscar banners.' });
    }
  });

  app.post('/api/banners', async (req: Request, res: Response) => {
    if (!isAuthorized(req)) {
      res.status(401).json({ error: 'Acesso não autorizado.' });
      return;
    }

    const imageUrl = typeof req.body?.imageUrl === 'string' ? req.body.imageUrl.trim() : '';
    const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
    const subtitle = typeof req.body?.subtitle === 'string' ? req.body.subtitle.trim() : '';

    if (!imageUrl) {
      res.status(400).json({ error: 'URL ou imagem do banner é obrigatória.' });
      return;
    }

    const banners = await fetchBanners();
    const newBanner: PromoBanner = {
      id: `banner-${crypto.randomUUID().slice(0, 8)}`,
      imageUrl,
      ...(title ? { title } : {}),
      ...(subtitle ? { subtitle } : {}),
      order: banners.length,
    };

    const updated = [...banners, newBanner];
    await saveBanners(updated);
    res.status(201).json({ banner: newBanner, banners: updated });
  });

  app.delete('/api/banners/:id', async (req: Request, res: Response) => {
    if (!isAuthorized(req)) {
      res.status(401).json({ error: 'Acesso não autorizado.' });
      return;
    }

    const id = req.params.id;
    const banners = await fetchBanners();
    const updated = banners.filter((b) => b.id !== id);
    await saveBanners(updated);
    await deleteBannerFromDb(id);
    res.json({ banners: updated });
  });

  app.put('/api/banners/reorder', async (req: Request, res: Response) => {
    if (!isAuthorized(req)) {
      res.status(401).json({ error: 'Acesso não autorizado.' });
      return;
    }

    const bannerIds = Array.isArray(req.body?.bannerIds) ? req.body.bannerIds : [];
    const banners = await fetchBanners();
    
    const reordered: PromoBanner[] = [];
    for (const id of bannerIds) {
      const found = banners.find((b) => b.id === id);
      if (found) {
        reordered.push({ ...found, order: reordered.length });
      }
    }
    // Add any missing banners
    for (const b of banners) {
      if (!reordered.some((r) => r.id === b.id)) {
        reordered.push({ ...b, order: reordered.length });
      }
    }

    await saveBanners(reordered);
    res.json({ banners: reordered });
  });

  // Founder Photo Endpoints
  app.get('/api/founder-photo', async (_req: Request, res: Response) => {
    try {
      const photoUrl = await fetchFounderPhoto();
      res.json({ photoUrl });
    } catch (err) {
      res.status(500).json({ error: 'Erro ao buscar foto da fundadora.' });
    }
  });

  app.post('/api/founder-photo', async (req: Request, res: Response) => {
    if (!isAuthorized(req)) {
      res.status(401).json({ error: 'Acesso não autorizado.' });
      return;
    }

    const photoUrl = typeof req.body?.photoUrl === 'string' ? req.body.photoUrl.trim() : null;
    if (!photoUrl) {
      res.status(400).json({ error: 'URL da foto da fundadora é obrigatória.' });
      return;
    }

    try {
      await saveFounderPhoto(photoUrl);
      res.json({ ok: true, photoUrl });
    } catch (err) {
      res.status(500).json({ error: 'Erro ao salvar foto da fundadora.' });
    }
  });

  app.delete('/api/founder-photo', async (req: Request, res: Response) => {
    if (!isAuthorized(req)) {
      res.status(401).json({ error: 'Acesso não autorizado.' });
      return;
    }

    try {
      await saveFounderPhoto(null);
      res.json({ ok: true, photoUrl: null });
    } catch (err) {
      res.status(500).json({ error: 'Erro ao remover foto da fundadora.' });
    }
  });

  // Institutional Banner Endpoints ("Mãe Atípica & Empreendedora • Quem Somos")
  app.get('/api/institutional-banner', async (_req: Request, res: Response) => {
    try {
      const imageUrl = await fetchInstitutionalBanner();
      res.json({ imageUrl });
    } catch (err) {
      res.status(500).json({ error: 'Erro ao buscar banner institucional.' });
    }
  });

  app.post('/api/institutional-banner', async (req: Request, res: Response) => {
    if (!isAuthorized(req)) {
      res.status(401).json({ error: 'Acesso não autorizado.' });
      return;
    }

    const imageUrl = typeof req.body?.imageUrl === 'string' ? req.body.imageUrl.trim() : '';
    if (!imageUrl) {
      res.status(400).json({ error: 'Imagem do banner institucional é obrigatória.' });
      return;
    }

    try {
      await saveInstitutionalBanner(imageUrl);
      res.json({ ok: true, imageUrl });
    } catch (err) {
      res.status(500).json({ error: 'Erro ao salvar banner institucional.' });
    }
  });

  app.delete('/api/institutional-banner', async (req: Request, res: Response) => {
    if (!isAuthorized(req)) {
      res.status(401).json({ error: 'Acesso não autorizado.' });
      return;
    }

    try {
      await saveInstitutionalBanner(null);
      res.json({ ok: true, imageUrl: null });
    } catch (err) {
      res.status(500).json({ error: 'Erro ao remover banner institucional.' });
    }
  });

  // Testimonials Endpoints
  app.get('/api/testimonials', async (_req: Request, res: Response) => {
    try {
      const testimonials = await fetchTestimonials();
      res.json({ testimonials });
    } catch {
      res.status(500).json({ error: 'Erro ao buscar depoimentos.' });
    }
  });

  app.put('/api/testimonials', async (req: Request, res: Response) => {
    if (!isAuthorized(req)) {
      res.status(401).json({ error: 'Acesso não autorizado.' });
      return;
    }

    const incoming = req.body?.testimonials;
    if (!Array.isArray(incoming)) {
      res.status(400).json({ error: 'Lista de depoimentos inválida.' });
      return;
    }

    try {
      await saveTestimonials(incoming);
      res.json({ ok: true, testimonials: incoming });
    } catch {
      res.status(500).json({ error: 'Erro ao salvar depoimentos.' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
