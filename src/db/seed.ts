/**
 * One-time seed script — inserts 6 sample products (one per category).
 * Run once with: npx tsx src/db/seed.ts
 *
 * Prices are stored in fils (smallest QAR unit): QAR 85 = 8500 fils.
 * Image paths point to placeholder assets in /public/assets/shop/.
 * FEATURE_SRS §6 categories:
 *   tote-bags | mugs | planners-journals | cards | qatar-heritage | home-essentials
 */

import { config } from 'dotenv';
config({ path: '.env.local' });

import { drizzle } from 'drizzle-orm/neon-http';
import { neon }    from '@neondatabase/serverless';
import { products } from './schema';

if (!process.env.DATABASE_URL) {
  console.error('❌  DATABASE_URL is not set in .env.local — aborting.');
  process.exit(1);
}

const sql = neon(process.env.DATABASE_URL);
const db  = drizzle(sql);

const SEED_PRODUCTS = [
  {
    name:        'Falcon Tote Bag',
    slug:        'sage-linen-tote-bag',
    category:    'tote-bags',
    description: 'A generously sized tote featuring Claire\'s falcon artwork. Practical enough for everyday errands and special enough to carry a piece of the collection with you.',
    price:       8500,   // QAR 85.00
    imageUrl:    '/assets/shop/product-tote.jpg',
    inStock:     true,
  },
  {
    name:        'Sophie Mug',
    slug:        'botanical-ceramic-mug',
    category:    'mugs',
    description: 'A ceramic mug featuring Sophie artwork from Claire\'s portrait collection. Designed as a warm, practical gift for animal lovers.',
    price:       6500,   // QAR 65.00
    imageUrl:    '/assets/shop/product-mug.jpg',
    inStock:     true,
  },
  {
    name:        'Cat Planner',
    slug:        'habibi-wellbeing-journal',
    category:    'planners-journals',
    description: 'A planner featuring Claire\'s cat artwork, with room for notes, plans, and creative ideas — designed to sit beautifully on any desk.',
    price:       12000,  // QAR 120.00
    imageUrl:    '/assets/shop/product-journal.jpg',
    inStock:     true,
  },
  {
    name:        'Greeting Card',
    slug:        'animal-connection-card-set',
    category:    'cards',
    description: 'A greeting card featuring Claire\'s animal artwork on quality card stock. Blank inside for personal messages.',
    price:       4500,   // QAR 45.00
    imageUrl:    '/assets/shop/product-cards.jpg',
    inStock:     true,
  },
  {
    name:        'Falcon Phone Case',
    slug:        'qatar-heritage-falcon-print',
    category:    'qatar-heritage',
    description: 'A phone case featuring Claire\'s falcon artwork, made for everyday use and gifting.',
    price:       18500,  // QAR 185.00
    imageUrl:    '/assets/shop/product-heritage.jpg',
    inStock:     true,
  },
  {
    name:        'Sophie Cushion',
    slug:        'cream-sage-linen-cushion',
    category:    'home-essentials',
    description: 'A soft cushion cover featuring Sophie artwork from Claire\'s portrait collection. Zip fastening; cushion pad not included.',
    price:       14500,  // QAR 145.00
    imageUrl:    '/assets/shop/product-home.jpg',
    inStock:     true,
  },
];

async function seed() {
  console.log('🌱  Seeding products table…');

  const inserted = await db
    .insert(products)
    .values(SEED_PRODUCTS)
    .returning();

  console.log(`✅  Inserted ${inserted.length} products:\n`);
  inserted.forEach((p) => {
    const qar = (p.price / 100).toFixed(2);
    console.log(`  [${p.id}] ${p.name} — QAR ${qar} (${p.category})`);
  });
}

seed().catch((err) => {
  console.error('❌  Seed failed:', err);
  process.exit(1);
});
