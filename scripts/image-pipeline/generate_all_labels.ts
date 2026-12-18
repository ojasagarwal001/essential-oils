import fs from "fs";
import path from "path";
import sharp from "sharp";
import { deriveSignatureColor } from "./signature_colors";
import { generateLabelSvg } from "./generate_label_svg";

const LABELS_DIR = path.join(__dirname, "../../public/labels");
fs.mkdirSync(LABELS_DIR, { recursive: true });

function getProducts() {
  const dumpPath = path.join(__dirname, "../../data/database_dump.json");
  if (fs.existsSync(dumpPath)) {
    const raw = JSON.parse(fs.readFileSync(dumpPath, "utf-8"));
    if (raw && raw.products && raw.products.length > 0) {
      return raw.products;
    }
  }
  const productsJsPath = path.join(__dirname, "../../js/products-data.js");
  if (fs.existsSync(productsJsPath)) {
    const content = fs.readFileSync(productsJsPath, "utf-8");
    const match = content.match(/window\.PRODUCTS_CATALOG\s*=\s*(\[[\s\S]*?\]);/);
    if (match) {
      return JSON.parse(match[1]);
    }
  }
  return [];
}

async function main() {
  const products = getProducts();
  console.log(`\n🏷️  Generating authentic botanical photo labels for ${products.length} products…\n`);

  let count = 0;
  for (const product of products) {
    const signatureColor = product.signatureColor || deriveSignatureColor(product.name, product.category);
    const svg = generateLabelSvg({
      name: product.name,
      botanicalName: product.botanicalName,
      category: product.category,
      shortSpec: product.shortSpec,
      slug: product.slug,
      bottleFormat: product.bottleFormat,
      signatureColor,
    });

    const outPng = path.join(LABELS_DIR, `${product.slug}.png`);
    await sharp(Buffer.from(svg))
      .png({ quality: 100 })
      .toFile(outPng);

    count++;
    if (count % 25 === 0 || count === products.length) {
      console.log(`  ✓ ${count}/${products.length} botanical labels generated (${product.slug}.png)`);
    }
  }

  console.log(`\n✅ Generated ${count} botanical label PNGs in public/labels/\n`);
}

main().catch(err => {
  console.error("Error generating labels:", err);
  process.exit(1);
});
