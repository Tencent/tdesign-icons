import fs from 'node:fs';
import path from 'node:path';

/**
 * 生成 uni-app / uni-app x 示例首页「全部图标」标签页用到的图标名清单。
 *
 * 图标名从固定版本的 CDN 字体 CSS（.t-icon-<name>:before）解析，
 * 与两个插件内 utils/icon-unicode 的码点表同源，保证清单里的名字都有对应字形；
 * 图标内容由 CDN 字体 + 码点表渲染。
 *
 * 可用 ICONS_VERSION / ICONS_CSS_URL 覆盖版本 / 数据源；拉取失败时回退到本地缓存。
 */

/** 与插件内 style/iconfont.css 的 @font-face、utils/icon-unicode 的码点表保持一致 */
const DEFAULT_VERSION = '0.4.6';
const VERSION = process.env.ICONS_VERSION || DEFAULT_VERSION;
const CSS_URL = process.env.ICONS_CSS_URL
  || `https://tdesign.gtimg.com/icon/${VERSION}/fonts/index.css`;

const CACHE_FILE = path.resolve(`.cache/icons-${VERSION}.css`);
const OUTPUTS = [
  'packages/uniapp/utils/icon-names.js',
  'packages/uniapp-x/utils/icon-names.ts',
];

/** 解析 .t-icon-<name>:before { content: "\eXXX"; }，按 CSS 顺序去重 */
function parseIconNames(css: string): string[] {
  const seen = new Set<string>();
  const names: string[] = [];
  const rule = /\.t-icon-([\w-]+):before\s*\{\s*content:\s*"[^"]+";/g;
  Array.from(css.matchAll(rule)).forEach((match) => {
    const name = match[1];
    if (seen.has(name)) return;
    seen.add(name);
    names.push(name);
  });
  if (names.length === 0) {
    throw new Error(`CSS 中未解析到 .t-icon-*:before 规则：${CSS_URL}`);
  }
  return names;
}

async function loadCss(): Promise<string> {
  try {
    const res = await fetch(CSS_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const css = await res.text();
    parseIconNames(css); // 校验通过才写缓存，避免把错误页面缓存下来
    fs.mkdirSync(path.dirname(CACHE_FILE), { recursive: true });
    fs.writeFileSync(CACHE_FILE, css);
    process.stdout.write(`[css] ${CSS_URL}\n`);
    return css;
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    if (fs.existsSync(CACHE_FILE)) {
      process.stderr.write(`[css] 拉取失败（${message}），改用本地缓存\n`);
      return fs.readFileSync(CACHE_FILE, 'utf8');
    }
    throw new Error(`无法获取 CSS 且没有本地缓存：${message}`);
  }
}

export function generateUniAppIconNamesTask() {
  return async function generateUniAppIconNames() {
    if (VERSION !== DEFAULT_VERSION) {
      process.stderr.write(`[icons] 版本 ${VERSION} 与包内静态码点表 / 字体（${DEFAULT_VERSION}）不同，请同步更新插件内 utils/icon-unicode 与 style/iconfont.css\n`);
    }
    const css = await loadCss();
    const names = parseIconNames(css);
    const content = '/* 由 pnpm run generate 生成，请勿手动修改 */\n'
      + `export const ICON_NAMES = [\n${names.map((name) => `  ${JSON.stringify(name)},\n`).join('')}];\n`;
    OUTPUTS.forEach((file) => {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, content);
    });
    process.stdout.write(`[icons] ${names.length} 个图标名 -> ${OUTPUTS.join(', ')}\n`);
  };
}
