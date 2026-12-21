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

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, 'data');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const BANNERS_FILE = path.join(DATA_DIR, 'banners.json');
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

function ensureBannersStore(): PromoBanner[] {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(BANNERS_FILE)) {
    fs.writeFileSync(BANNERS_FILE, JSON.stringify(INITIAL_BANNERS, null, 2), 'utf-8');
    return INITIAL_BANNERS;
  }
  try {
    const raw = fs.readFileSync(BANNERS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed as PromoBanner[];
    }
  } catch {
    // reseed
  }
  fs.writeFileSync(BANNERS_FILE, JSON.stringify(INITIAL_BANNERS, null, 2), 'utf-8');
  return INITIAL_BANNERS;
}

function saveBanners(banners: PromoBanner[]): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(BANNERS_FILE, JSON.stringify(banners, null, 2), 'utf-8');
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

function ensureDataStore(): Product[] {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(PRODUCTS_FILE)) {
    fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(INITIAL_PRODUCTS, null, 2), 'utf-8');
    return INITIAL_PRODUCTS;
  }
  try {
    const raw = fs.readFileSync(PRODUCTS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as Product[];
    }
  } catch {
    // Re-seed if file was corrupted
  }
  fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(INITIAL_PRODUCTS, null, 2), 'utf-8');
  return INITIAL_PRODUCTS;
}

function saveProducts(products: Product[]): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2), 'utf-8');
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
  ensureDataStore();

  const app = express();
  app.use(express.json({ limit: '25mb' }));

  app.get('/api/products', (_req: Request, res: Response) => {
    const products = ensureDataStore();
    res.json({ products });
  });

  app.post('/api/admin/login', (req: Request, res: Response) => {
    const password = typeof req.body?.password === 'string' ? req.body.password.trim() : '';
    if (password === ADMIN_PASSWORD) {
      res.json({ ok: true });
      return;
    }
    res.status(401).json({ ok: false, error: 'Senha incorreta. Tente novamente.' });
  });

  app.post('/api/products', (req: Request, res: Response) => {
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

    const products = ensureDataStore();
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
    saveProducts(updated);
    res.status(201).json({ product: newProduct, products: updated });
  });

  app.put('/api/products/:id', (req: Request, res: Response) => {
    if (!isAuthorized(req)) {
      res.status(401).json({ error: 'Acesso não autorizado.' });
      return;
    }

    const id = req.params.id;
    const products = ensureDataStore();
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
    saveProducts(updated);
    res.json({ product: updatedProduct, products: updated });
  });

  app.delete('/api/products/:id', (req: Request, res: Response) => {
    if (!isAuthorized(req)) {
      res.status(401).json({ error: 'Acesso não autorizado.' });
      return;
    }

    const id = req.params.id;
    const products = ensureDataStore();
    const updated = products.filter((p) => p.id !== id);
    if (updated.length === products.length) {
      res.status(404).json({ error: 'Produto não encontrado.' });
      return;
    }

    saveProducts(updated);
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
    const products = ensureDataStore();

    const catalogSummary = products
      .map(
        (p) =>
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

  app.post('/api/admin/batch-import', (req: Request, res: Response) => {
    if (!isAuthorized(req)) {
      res.status(401).json({ error: 'Acesso não autorizado.' });
      return;
    }

    const items = Array.isArray(req.body?.items) ? req.body.items : [];
    if (items.length === 0) {
      res.status(400).json({ error: 'Nenhum item enviado para publicação.' });
      return;
    }

    const currentProducts = ensureDataStore();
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
  app.get('/api/banners', (_req: Request, res: Response) => {
    const banners = ensureBannersStore();
    res.json({ banners });
  });

  app.post('/api/banners', (req: Request, res: Response) => {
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

    const banners = ensureBannersStore();
    const newBanner: PromoBanner = {
      id: `banner-${crypto.randomUUID().slice(0, 8)}`,
      imageUrl,
      ...(title ? { title } : {}),
      ...(subtitle ? { subtitle } : {}),
      order: banners.length,
    };

    const updated = [...banners, newBanner];
    saveBanners(updated);
    res.status(201).json({ banner: newBanner, banners: updated });
  });

  app.delete('/api/banners/:id', (req: Request, res: Response) => {
    if (!isAuthorized(req)) {
      res.status(401).json({ error: 'Acesso não autorizado.' });
      return;
    }

    const id = req.params.id;
    const banners = ensureBannersStore();
    const updated = banners.filter((b) => b.id !== id);
    saveBanners(updated);
    res.json({ banners: updated });
  });

  app.put('/api/banners/reorder', (req: Request, res: Response) => {
    if (!isAuthorized(req)) {
      res.status(401).json({ error: 'Acesso não autorizado.' });
      return;
    }

    const bannerIds = Array.isArray(req.body?.bannerIds) ? req.body.bannerIds : [];
    const banners = ensureBannersStore();
    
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

    saveBanners(reordered);
    res.json({ banners: reordered });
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
