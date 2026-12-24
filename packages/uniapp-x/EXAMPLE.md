# tdesign-icons-uniapp-x 示例工程

标准的 **uni-app x 项目结构**（HBuilderX 原生）：源码与资源全部位于项目根目录，
`App.uvue` / `main.uts` / `manifest.json` / `pages.json` / `pages/` / `uni_modules/` 直接在
`packages/uniapp-x/` 下。uni-app x 不支持 vue-cli 及 CLI 的 `src/` 目录结构，因此没有
`vite.config.js`、包根 `package.json` 或 `index.html`，用 HBuilderX 直接导入本目录即可运行。

插件放在 `uni_modules/tdesign-icons-uniapp-x/` **真实目录**，该目录同时是 npm 包根与 DCloud 插件目录，
easycom 自动扫描其中的组件。

## 运行

在仓库根目录生成图标组件与示例首页的图标名清单：

```bash
corepack pnpm install
corepack pnpm run generate   # 含插件组件与 utils/icon-names.ts（需访问 CDN 字体 CSS）
```

用 HBuilderX 打开 `packages/uniapp-x/` 目录，运行到浏览器 / App / 小程序即可。

> 换 CDN 字体版本时须同步更新插件内 `utils/icon-unicode.ts` 与 `style/iconfont.css`。
> 小程序端需在 `manifest.json` 里填自己的 `mp-weixin.appid`。

## 目录结构

```
.
├── App.uvue / main.uts / manifest.json / pages.json
├── pages/index/index.uvue                       # 演示页
├── style/multicolor.css
├── utils/demo.ts
├── utils/icon-names.ts                          # 生成物
├── static/
├── uni_modules/
│   └── tdesign-icons-uniapp-x/                  # 真实插件目录 = npm 包根
│       ├── package.json                         # 唯一发布清单（name + id + dcloudext）
│       ├── README.md  LICENSE  changelog.md     # 插件的文档、协议、更新日志都在这里
│       ├── components/<name>-icon/<name>-icon.uvue  # 生成物，模板在 gulp/template/icon.uvue
│       ├── components/t-icon/t-icon.uvue             # 生成物，通用字体图标，模板在 gulp/template/t-icon.uvue
│       ├── style/  utils/
│       └── index.uts  index.ts  manifest.ts  global-config.ts
└── gulp/  .changelog/
```

## 插件引入方式

- **HBuilderX 工程**：从 DCloud 插件市场导入，插件落到项目根的 `uni_modules/tdesign-icons-uniapp-x/`，easycom 自动注册组件。
- **npm 安装**：easycom 默认不扫 `node_modules`，需拷到 `uni_modules/` 或配
  `pages.json` 的 `easycom.custom`（见包 `README.md`）。
