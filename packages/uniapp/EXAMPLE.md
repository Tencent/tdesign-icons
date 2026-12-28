# tdesign-icons-uniapp 示例工程

标准的 **uni-app 项目结构**（HBuilderX 原生）：源码与资源全部位于项目根目录，
`App.vue` / `main.js` / `manifest.json` / `pages.json` / `pages/` / `uni_modules/` 直接在
`packages/uniapp/` 下，不依赖 vue-cli / Vite CLI，也没有 `src/` 目录。

插件放在 `uni_modules/tdesign-icons-uniapp/` **真实目录**，该目录同时是 npm 包根与 DCloud 插件目录，
一份插件目录既能在 HBuilderX 里开发/调试，也能原样发布到 npm 和 DCloud 插件市场。

## 运行

在仓库根目录生成图标组件与示例首页的图标名清单：

```bash
corepack pnpm install
corepack pnpm run generate   # 含插件组件与 utils/icon-names.js（需访问 CDN 字体 CSS）
```

用 HBuilderX 打开 `packages/uniapp/` 目录，运行到浏览器 / App / 小程序即可。

> 小程序端需在 `manifest.json` 里填自己的 `mp-weixin.appid`。

## 目录结构

```
.
├── App.vue / main.js / manifest.json / pages.json
├── pages/index/index.vue                        # 演示页
├── style/multicolor.css
├── utils/demo.js
├── utils/icon-names.js                          # 生成物
├── static/
├── uni_modules/
│   └── tdesign-icons-uniapp/                    # 真实插件目录 = npm 包根
│       ├── package.json                         # 唯一发布清单（name + id + dcloudext）
│       ├── README.md  LICENSE  changelog.md     # 插件的文档、协议、更新日志都在这里
│       ├── components/<name>-icon/<name>-icon.vue   # 生成物，模板在 gulp/template/icon.vue
│       ├── components/t-icon/t-icon.vue             # 生成物，通用字体图标，模板在 gulp/template/t-icon.vue
│       ├── style/  utils/
│       └── index.uts  index.ts  manifest.ts  global-config.ts
└── gulp/  .changelog/
```

## 插件引入方式

- **HBuilderX 工程**：从 DCloud 插件市场导入，插件落到项目根的 `uni_modules/tdesign-icons-uniapp/`，easycom 自动注册组件，直接用短标签。
- **npm 安装**：包内容就是插件目录本身；easycom 默认不扫 `node_modules`，需拷到
  `uni_modules/` 或在 `pages.json` 配 `easycom.custom`（见包 `README.md`）。
