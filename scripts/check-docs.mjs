import { compile } from '@mdx-js/mdx';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const docsRoot = join(repoRoot, 'docs');
const publicRoot = join(docsRoot, 'public');

function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const file = join(dir, entry);
    if (statSync(file).isDirectory()) files.push(...walk(file));
    else files.push(file);
  }
  return files;
}

function existsAsPage(file) {
  if (existsSync(file)) return true;
  if (file.endsWith('.md') && existsSync(`${file}x`)) return true;
  if (file.endsWith('.html') && existsSync(`${file.slice(0, -5)}.mdx`)) return true;
  return false;
}

function checkTarget(target, file) {
  if (!target || /^(https?:|mailto:|#|data:)/.test(target)) return null;

  const clean = target.split('#')[0].split('?')[0];
  if (!clean) return null;

  let candidate;
  if (clean.startsWith('/img/') || clean.startsWith('/mcube-') || clean === '/favicon.ico') {
    candidate = join(publicRoot, clean);
  } else if (clean.startsWith('/')) {
    candidate = join(docsRoot, clean);
  } else {
    candidate = resolve(dirname(file), clean);
  }

  if (existsAsPage(candidate)) return null;

  if (clean.startsWith('/')) {
    const withExt = existsAsPage(`${candidate}.mdx`) || existsAsPage(join(candidate, 'index.mdx'));
    if (withExt) return null;
  }

  return `${relative(repoRoot, file)}: 链接目标不存在 -> ${target}`;
}

const errors = [];
const files = walk(docsRoot).filter((file) => file.endsWith('.md') || file.endsWith('.mdx'));

for (const file of files) {
  const source = readFileSync(file, 'utf8');

  try {
    await compile(source);
  } catch (error) {
    errors.push(`${relative(repoRoot, file)}: MDX 编译失败 -> ${error.message}`);
  }

  const linkPattern = /!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  for (const match of source.matchAll(linkPattern)) {
    const error = checkTarget(match[1], file);
    if (error) errors.push(error);
  }
}

for (const file of walk(docsRoot).filter((file) => file.endsWith('_meta.json'))) {
  const data = JSON.parse(readFileSync(file, 'utf8'));
  const visit = (items) => {
    for (const item of items) {
      if (!item || typeof item !== 'object') continue;
      if (typeof item.link === 'string') {
        const error = checkTarget(item.link, file);
        if (error) errors.push(`${relative(repoRoot, file)}: 导航链接无效 -> ${item.link}`);
      }
      if (Array.isArray(item.items)) visit(item.items);
    }
  };
  if (Array.isArray(data)) visit(data);
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  console.error(`\n共发现 ${errors.length} 个文档问题。`);
  process.exit(1);
}

console.log(`文档检查通过：${files.length} 个页面，链接和导航均可解析。`);
