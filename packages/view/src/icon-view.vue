<template>
  <div
    :key="configuration.currentType"
    :class="[
      't-icons-view',
      'scrollbar',
      { 't-icons-view--framework-content': isFrameworkContent },
    ]"
  >
    <div class="t-icons-view__header" @mouseenter="hidePopover">
      <div
        style="
          display: flex;
          justify-content: space-between;
          align-items: baseline;
        "
      >
        <div class="t-icons-view__header-title">
          <h1>{{ lang.title }}</h1>
          <span style="margin: 0 0 0 24px">
            {{ count }} {{ lang.icon }} ｜
            <t-link
              theme="primary"
              href="https://www.figma.com/community/file/1543189085651776104"
              target="_blank"
            >
              {{ lang.figmaFileText }}
            </t-link></span
          >
        </div>
        <t-input
          :size="isFrameworkContent ? 'medium' : 'large'"
          :placeholder="lang.search"
          :style="{
            marginLeft: '16px',
            width: isFrameworkContent ? '280px' : '480px',
            pointerEvents: 'all',
          }"
          @change="handleSearchIcon"
          v-model="searchStr"
          clearable
        >
          <template #prefix-icon>
            <search-icon />
          </template>
        </t-input>
      </div>
    </div>
    <div class="t-icons-view__body scrollbar">
      <!-- 左侧 categories -->
      <div class="t-icons-view__left" @mouseenter="hidePopover">
        <div style="font-size: 16px; color: var(--text-primary)">
          <t-radio-group
            v-model="configuration.currentType"
            variant="default-filled"
            style="margin-top: 8px"
          >
            <t-radio-button value="outline">{{
              lang.types.outline
            }}</t-radio-button>
            <t-radio-button value="filled">{{
              lang.types.filled
            }}</t-radio-button>
          </t-radio-group>
        </div>
        <div class="t-icons-view__categories scrollbar">
          <div
            v-for="(category, index) in allIcons"
            :key="index"
            class="t-icons-view__categories-link"
          >
            <a
              theme="default"
              variant="text"
              class="categories-link"
              :href="`#${category.labelEn}`"
              @click="(e) => proxyTitleAnchor(e, scrollElementSelector)"
              >{{ isEn ? category.labelEn : category.title }}</a
            >
          </div>
        </div>
      </div>
      <!-- 右侧编辑区 -->
      <t-space
        direction="vertical"
        class="t-icons-view__operations"
        size="32px"
        @mouseenter="hidePopover"
      >
        <div
          v-if="configuration.currentType !== 'filled'"
          style="font-size: 16px; color: var(--text-primary)"
        >
          {{ lang.strokeText }}
          <t-slider
            v-model="configuration.strokeWidth"
            :step="0.5"
            :min="0.5"
            :max="2.5"
            :marks="{ 0.5: 0.5, 1: 1, 1.5: 1.5, 2: 2, 2.5: 2.5 }"
            style="margin-top: 16px"
          />
        </div>
        <div>
          <div
            style="font-size: 16px; margin: 32px 0; color: var(--text-primary)"
            v-if="configuration.currentType !== 'filled'"
          >
            {{ lang.iconTypeText }}
            <t-radio-group
              v-model="configuration.strokeTypes"
              variant="default-filled"
              style="margin-top: 8px"
            >
              <t-radio-button value="outline">{{
                lang.strokeTypes.outline
              }}</t-radio-button>
              <t-radio-button value="outlineFilled">{{
                lang.strokeTypes.outlineFilled
              }}</t-radio-button>
            </t-radio-group>
          </div>
          <div
            v-if="configuration.currentType !== 'filled'"
            style="font-size: 16px; color: var(--text-primary)"
          >
            {{ lang.colorText }}
            <t-radio-group
              v-model="configuration.colorType"
              variant="default-filled"
              style="margin-top: 16px"
              :key="configuration.strokeTypes"
            >
              <t-radio-button
                value="single"
                v-if="configuration.strokeTypes === 'outline'"
                >{{ lang.colorTypes.single }}</t-radio-button
              >
              <t-radio-button value="double">{{
                lang.colorTypes.double
              }}</t-radio-button>
              <t-radio-button
                value="multiple"
                v-if="configuration.strokeTypes === 'outlineFilled'"
                >{{ lang.colorTypes.multiple }}</t-radio-button
              >
            </t-radio-group>
          </div>
          <div
            style="display: flex; gap: 16px; font-size: 14px"
            v-if="
              configuration.currentType === 'filled' ||
              (configuration.currentType !== 'filled' &&
                configuration.strokeTypes === 'outlineFilled')
            "
          >
            <div>
              <p style="color: var(--text-secondary)">
                {{ lang.fillColor1Text }}
              </p>
              <t-color-picker
                v-model="configuration.fillColor1"
                :color-modes="['monochrome']"
                :input-props="{
                  autoWidth: false
                }"
                :enable-alpha="true"
                format="RGBA"
                style="margin: 8px 0 0 0"
              ></t-color-picker>
            </div>
            <div
              v-if="
                configuration.currentType !== 'filled' &&
                configuration.colorType === 'multiple'
              "
            >
              <div v-if="configuration.colorType !== 'single'">
                <p style="color: var(--text-secondary)">
                  {{ lang.fillColor2Text }}
                </p>
                <t-color-picker
                  v-model="configuration.fillColor2"
                  :color-modes="['monochrome']"
                  :input-props="{
                    autoWidth: false
                  }"
                  :enable-alpha="true"
                  format="RGBA"
                  style="margin: 8px 0 0 0"
                ></t-color-picker>
              </div>
            </div>
          </div>
          <div style="display: flex; gap: 16px; font-size: 14px">
            <div v-if="configuration.currentType !== 'filled'">
              <p style="color: var(--text-secondary)">
                {{ lang.strokeColor1Text }}
              </p>
              <t-color-picker
                v-model="configuration.strokeColor1"
                :color-modes="['monochrome']"
                :input-props="{
                  autoWidth: false
                }"
                :enable-alpha="true"
                format="RGBA"
                style="margin: 8px 0 0 0"
              ></t-color-picker>
            </div>
            <div
              v-if="
                ((configuration.colorType === 'double' &&
                  configuration.strokeTypes === 'outline') ||
                  configuration.colorType === 'multiple') &&
                configuration.currentType !== 'filled'
              "
            >
              <p style="color: var(--text-secondary)">
                {{ lang.strokeColor2Text }}
              </p>
              <t-color-picker
                v-model="configuration.strokeColor2"
                :color-modes="['monochrome']"
                :input-props="{
                  autoWidth: false
                }"
                :enable-alpha="true"
                format="RGBA"
                style="margin: 8px 0 0 0"
              ></t-color-picker>
            </div>
          </div>
        </div>
        <t-button theme="default" @click="handleReset" style="border-color:var(--td-border-level-2-color)">{{
          lang.resetText
        }}</t-button>
      </t-space>
    </div>
    <!-- 中间图标展示 -->
    <div class="t-icons-view__content scrollbar">
      <div v-if="allIcons.length > 0">
        <div
          v-for="(icons, index) in allIcons"
          :key="index"
        >
          <p
            class="category-title"
            style="display: flex; align-items: center; font-weight: 600"
            @mouseenter="hidePopover"
          >
            <span :id="icons.type" style="margin-right: 8px; font-size: 16px">{{
              isEn ? icons.labelEn : icons.title
            }} ({{ icons.count }})</span>
            <t-tooltip :content="isEn ? icons.descriptionEN : icons.descriptionCN" >
               <info-circle-icon style="color: var(--text-disabled)" v-if="icons.descriptionCN" />
            </t-tooltip>
          </p>
          <li
            v-for="(icon, index) in icons.icons"
            :key="index"
            class="t-icons-view__wrapper"
            :id="icon.name"
            @mouseenter="handleHoverIcon"
          >
            <svg
              width="1em"
              height="1em"
              style="font-size: 30px; margin-bottom: 8px"
            >
              <use :href="`#t-icon-${icon.name}`" />
            </svg>
            <div class="t-icons-view__name">{{ icon.name }}</div>
          </li>
        </div>
      </div>
      <div v-else class="t-icons-view__empty">
        <empty-svg />
        <p class="title">{{ lang.empty.title }}</p>
        <p class="description">{{ lang.empty.description }}</p>
        <t-button @click="handleCreateIssue">{{ lang.empty.buttonText }}</t-button>
      </div>
    </div>

    <div
      class="t-icons-view__operation"
      id="tooltip"
      role="tooltip"
      style="display: none"
      v-if="!isFrameworkContent"
    >
      <div @click="() => handleCopyIcon('svg')">
        {{ lang.operationText.copySvg }}
      </div>
      <div @click="() => handleCopyIcon('png')">
        {{ lang.operationText.copyPng }}
      </div>
      <div @click="() => handleCopyIcon('name')">
        {{ lang.operationText.copyName }}
      </div>
      <div @click="() => handleCopyIcon('react')">
        {{ lang.operationText.copyReact }}
      </div>
      <div @click="() => handleCopyIcon('vue')">
        {{ lang.operationText.copyVue }}
      </div>
      <t-divider style="margin: 2px 0" />
      <div @click="() => handleDownloadIcon('svg')">
        {{ lang.operationText.downloadSvg }}
      </div>
      <div @click="() => handleDownloadIcon('png')">
        {{ lang.operationText.downloadPng }}
      </div>
    </div>
    <svg-sprite
      :stroke-width="configuration.strokeWidth"
      :fill-color1="configuration.fillColor1"
      :fill-color="configuration.fillColor1"
      :fill-color2="configuration.fillColor2"
      :stroke-color1="configuration.strokeColor1"
      :stroke-color2="configuration.strokeColor2"
      :stroke-color="configuration.strokeColor1"
    />
  </div>
</template>

<script setup lang="jsx">
import {
  RadioGroup as TRadioGroup,
  RadioButton as TRadioButton,
  Space as TSpace,
  MessagePlugin,
  Input as TInput,
  Slider as TSlider,
  ColorPicker as TColorPicker,
  Divider as TDivider,
  Button as TButton,
  Link as TLink,
  Tooltip as TTooltip,
} from 'tdesign-vue-next/lib';

import { SearchIcon, InfoCircleIcon } from 'tdesign-icons-vue-next';
import {
  onMounted,
  ref,
  computed,
  shallowRef,
  reactive,
  watch,
  nextTick,
  defineProps,
  onBeforeUnmount,
} from 'vue';
import forEach from 'lodash/forEach';
import debounce from 'lodash/debounce';
import { createPopper } from '@popperjs/core';
import { zhCN, enUS } from './i18n';
import {
  calcNavHighlight,
  proxyTitleAnchor,
  getRoot,
  anchorHighlight,
  appendStyleSheet,
  kebabToPascal,
  pascalToKebab,
} from './utils/index';
import { manifest as manifestSrc } from './manifest';
import SvgSprite from '../gulp/template/svg-sprite.vue';
import EmptySvg from './components/empty-svg.vue';

let popperInstance = null;

const DEFAULT_FILL_COLOR1 = '#02d8f2';
const DEFAULT_FILL_COLOR2 = '#ffaa75';
const DEFAULT_STROKE_COLOR2 = '#0262f8';

const initConfiguration = {
  currentType: 'outline',
  colorType: 'single',
  strokeTypes: 'outline',
  activeCategory: '',
  strokeWidth: 2,
  fillColor1: 'transparent',
  fillColor2: 'transparent',
  strokeColor1: 'currentColor',
  strokeColor2: 'currentColor',
};

// 是否为嵌入框架的渲染内容
const { frameworkContent = false } = defineProps();

const manifest = shallowRef(manifestSrc);
const lang = ref(zhCN);
const initialized = ref(false);
const isEn = ref(false);
const searchStr = ref('');
const anchorArr = ref([]);
const linkTopArr = ref([]);
const currentIconName = ref('');
const count = ref(0);
const activeCategory = ref('');

// default icon configurations
const configuration = reactive({
  ...initConfiguration,
});

const applyQueryConfiguration = () => {
  const searchParams = new URLSearchParams(window.location.search);
  const hasFillColor = ['fillColor', 'fillColor1', 'fillColor2'].some((key) => searchParams.has(key));
  const hasStrokeColor = ['strokeColor', 'strokeColor1', 'strokeColor2'].some((key) => searchParams.has(key));
  const hasSecondaryColor = searchParams.has('fillColor2') || searchParams.has('strokeColor2');
  const fillColor = searchParams.get('fillColor');
  const strokeColor = searchParams.get('strokeColor');
  const colorParams = {
    fillColor1: searchParams.get('fillColor1') || fillColor,
    fillColor2: searchParams.get('fillColor2') || fillColor,
    strokeColor1: searchParams.get('strokeColor1') || strokeColor,
    strokeColor2: searchParams.get('strokeColor2') || strokeColor,
  };

  if (configuration.currentType !== 'filled' && hasFillColor) {
    configuration.strokeTypes = 'outlineFilled';
    configuration.colorType = hasSecondaryColor ? 'multiple' : 'double';
  } else if (configuration.currentType !== 'filled' && hasStrokeColor) {
    configuration.strokeTypes = 'outline';
    configuration.colorType = hasSecondaryColor ? 'double' : 'single';
  }

  Object.entries(colorParams).forEach(([key, value]) => {
    if (value) configuration[key] = value;
  });

  const strokeWidth = Number(searchParams.get('strokeWidth'));
  if (strokeWidth >= 0.5 && strokeWidth <= 2.5) {
    configuration.strokeWidth = strokeWidth;
  }
};

watch(
  () => configuration.currentType,
  (newType) => {
    if (!initialized.value) return;
    if (newType === 'filled' && configuration.fillColor1 === 'transparent') {
      configuration.fillColor1 = 'currentColor';
    } else if (
      newType === 'outline'
      && configuration.fillColor1 === 'currentColor'
    ) configuration.fillColor1 = 'transparent';
    activeCategory.value = getRoot()?.querySelector('.active').innerHTML;
    nextTick(() => {
      getHighlightRefValue();
      registerScrollEvent();
    });
  },
);

watch(
  () => configuration.fillColor1,
  (newColor) => {
    if (configuration.colorType === 'single') {
      configuration.fillColor2 = newColor;
    } else if (
      configuration.colorType === 'double'
      && configuration.strokeTypes === 'outlineFilled'
    ) {
      configuration.fillColor2 = newColor;
    }
  },
);

watch(
  () => configuration.strokeColor1,
  (newColor) => {
    if (configuration.colorType === 'single') {
      configuration.strokeColor2 = newColor;
    } else if (
      configuration.colorType === 'double'
      && configuration.strokeTypes === 'outlineFilled'
    ) {
      configuration.strokeColor2 = newColor;
    }
  },
);

watch(
  () => configuration.strokeTypes,
  (newType) => {
    if (!initialized.value) return;
    configuration.colorType = 'double';
    if (newType === 'outlineFilled') {
      configuration.fillColor1 = DEFAULT_FILL_COLOR1;
      configuration.fillColor2 = DEFAULT_FILL_COLOR2;
      configuration.strokeColor2 = DEFAULT_STROKE_COLOR2;
      return;
    }
    configuration.fillColor2 = 'transparent';
    configuration.fillColor1 = 'transparent';
  },
);

watch(
  () => configuration.colorType,
  (newColorType) => {
    if (!initialized.value) return;
    if (newColorType === 'single') {
      configuration.strokeColor2 = configuration.strokeColor1;
    }
    if (newColorType === 'double') {
      if (configuration.strokeTypes === 'outlineFilled') {
        configuration.fillColor2 = configuration.fillColor1;
        configuration.strokeColor2 = configuration.strokeColor1;
      } else {
        configuration.strokeColor2 = DEFAULT_STROKE_COLOR2;
      }
    }
    if (newColorType === 'multiple') {
      configuration.fillColor2 = DEFAULT_FILL_COLOR2;
      configuration.strokeColor2 = DEFAULT_STROKE_COLOR2;
    }
  },
);

watch(
  () => configuration,
  () => {
    if (isFrameworkContent.value) return;
    localStorage.setItem('tdesign-icons-editor', JSON.stringify(configuration));
  },
  {
    deep: true,
  },
);

// 是否为嵌入框架内展示，减少展示内容和配置功能
const isFrameworkContent = computed(() => !!frameworkContent);

// 组件渲染在 shadow DOM 内，MessagePlugin 默认挂载 document.body 会丢失样式，需指定挂载点
const messageAttach = () => getRoot()?.querySelector('.t-icons-view') || document.body;

const message = {
  success: (content) => MessagePlugin.success({ content, attach: messageAttach }),
  error: (content) => MessagePlugin.error({ content, attach: messageAttach }),
};

const categories = computed(
  () => ({
    ...manifest.value[configuration.currentType],
  } || {}),
);

const allIcons = computed(() => {
  const types = Object.keys(categories.value).sort();
  return types.reduce(
    (acc, type) => acc.concat({
      type,
      labelEn: categories.value[type].labelEn,
      title: categories.value[type].labelCN,
      descriptionCN: categories.value[type].descriptionCN,
      descriptionEn: categories.value[type].descriptionEN,
      icons: categories.value[type].icons,
      count: categories.value[type].icons.length,
    }),
    [],
  );
});

const scrollElementSelector = computed(() => (frameworkContent ? '.t-icons-view__content' : '.t-icons-view'));

const handleReset = () => {
  configuration.fillColor1 = configuration.currentType === 'filled' ? 'currentColor' : 'transparent';
  configuration.fillColor2 = initConfiguration.fillColor2;
  configuration.strokeColor1 = initConfiguration.strokeColor1;
  configuration.strokeColor2 = initConfiguration.strokeColor2;
  configuration.strokeWidth = initConfiguration.strokeWidth;
};

const handleHoverIcon = (e) => {
  const triggerNode = e.currentTarget;
  if (!triggerNode?.classList?.contains('t-icons-view__wrapper')) return;

  const iconName = triggerNode.getAttribute('id');
  if (popperInstance && currentIconName.value === iconName) return;

  popperInstance?.destroy();
  currentIconName.value = iconName;

  const tooltip = getRoot()?.querySelector('#tooltip');
  tooltip.style.display = 'block';

  popperInstance = createPopper(triggerNode, tooltip, {
    placement: 'right-start',
    modifiers: [
      {
        name: 'flip',
        options: {
          fallbackPlacements: ['right'],
        },
      },
    ],
  });
};

const getCurrentRawSvg = () => {
  const svg = getRoot()?.querySelector(`#t-icon-${currentIconName.value}`);
  const svgString = new XMLSerializer().serializeToString(svg);
  // eslint-disable-next-line no-useless-escape
  const regex = /<symbol[^>]*>|<\/symbol>/g;
  const resultString = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">${svgString.replace(
    regex,
    '',
  )}</svg>`;
  return resultString;
};

const handleCopyIcon = async (type) => {
  const isSingleColor = configuration.colorType === 'single';
  const componentName = `${kebabToPascal(currentIconName.value)}Icon`;

  const fillColor = isSingleColor
    ? configuration.fillColor1
    : JSON.stringify([configuration.fillColor1, configuration.fillColor2]);
  const strokeColor = isSingleColor
    ? configuration.strokeColor1
    : JSON.stringify([configuration.strokeColor1, configuration.strokeColor2]);

  try {
    if (type === 'vue') {
      const fillText = !isSingleColor ? fillColor : `"${fillColor}"`;
      const strokeText = !isSingleColor ? strokeColor : `"${strokeColor}"`;
      await navigator.clipboard.writeText(
        `<${pascalToKebab(componentName)} :fill-color='${fillText}' :stroke-color='${strokeText}' :stroke-width="${configuration.strokeWidth}"/>`,
      );
    } else if (type === 'react') {
      const fillText = !isSingleColor ? `{${fillColor}}` : `'${fillColor}'`;
      const strokeText = !isSingleColor
        ? `{${strokeColor}}`
        : `'${strokeColor}'`;
      await navigator.clipboard.writeText(
        `<${componentName} fillColor=${fillText} strokeColor=${strokeText} strokeWidth={${
          configuration.strokeWidth
        }}/>`,
      );
    } else if (type === 'svg') {
      // copy svg content
      const resultString = getCurrentRawSvg();
      await navigator.clipboard.writeText(resultString);
    } else if (type === 'name') {
      await navigator.clipboard.writeText(currentIconName.value);
    } else {
      const resultString = getCurrentRawSvg();
      const svgBlob = new Blob([resultString], {
        type: 'image/svg+xml;charset=utf-8',
      });
      const canvas = document.createElement('canvas');
      canvas.width = 24;
      canvas.height = 24;
      const ctx = canvas.getContext('2d');
      const url = URL.createObjectURL(svgBlob);
      const img = new Image();

      img.onload = () => {
        ctx.drawImage(img, 0, 0);

        const pngUrl = canvas.toDataURL('image/png');

        fetch(pngUrl)
          .then((res) => res.blob())
          .then((blob) => {
            // 使用 Clipboard API 复制到剪贴板
            navigator.clipboard.write([
              new ClipboardItem({ 'image/png': blob }),
            ]);
          });
      };
      img.src = url;
    }
    message.success(lang.value.copied);
  } catch {
    message.error(lang.value.copyFailed);
  }
};

const handleDownloadIcon = (type) => {
  const svgString = getCurrentRawSvg();
  try {
    if (type === 'svg') {
      const blob = new Blob([svgString], { type: 'image/svg+xml' });
      const imgUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.download = `${currentIconName.value}.svg`;
      a.target = '_blank';
      a.href = imgUrl;
      a.click();
    } else {
      const svgBlob = new Blob([svgString], {
        type: 'image/svg+xml;charset=utf-8',
      });
      const canvas = document.createElement('canvas');
      canvas.width = 24;
      canvas.height = 24;
      const ctx = canvas.getContext('2d');
      const url = URL.createObjectURL(svgBlob);
      const img = new Image();

      img.onload = () => {
        ctx.drawImage(img, 0, 0);

        const pngUrl = canvas.toDataURL('image/png');

        const downloadLink = document.createElement('a');
        downloadLink.href = pngUrl;
        downloadLink.download = `${currentIconName.value}.png`;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        URL.revokeObjectURL(url);
      };
      img.src = url;
    }
  } catch {
    message.error(lang.value.downloadFailed);
  } finally {
    message.success(lang.value.downloaded);
  }
};

const handleSearchIcon = debounce((searchStr) => {
  const searchTokens = (searchStr || '')
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!searchTokens.length) {
    manifest.value = manifestSrc;
  } else {
    const searchManifest = {};
    const matchTokens = (...fields) => searchTokens.every((token) => fields.some((field) => field.includes(token)));
    forEach(manifestSrc, (categories, key) => {
      searchManifest[key] = {};
      forEach(categories, (ctx, category) => {
        if (matchTokens(ctx.labelCN.toLowerCase(), ctx.labelEn.toLowerCase())) {
          searchManifest[key][category] = ctx;
        } else {
          ctx.icons.forEach((icon) => {
            if (matchTokens(icon.name.toLowerCase(), ...icon.keywords.map((keyword) => keyword.toLowerCase()))) {
              if (!searchManifest[key][category]) {
                searchManifest[key][category] = {
                  labelCN: ctx.labelCN,
                  labelEn: ctx.labelEn,
                  icons: [],
                };
              }
              searchManifest[key][category].icons.push(icon);
            }
          });
        }
      });
    });
    manifest.value = searchManifest;
  }
  const tabCategories = Object.keys(categories.value);
  configuration.activeCategory = tabCategories.length
    ? categories.value[tabCategories?.[0]]?.labelEn
    : '';
  nextTick(() => {
    getHighlightRefValue();
    registerScrollEvent();
  });
}, 250);

const activeCurrentCategory = () => {
  hidePopover();
  anchorHighlight(
    anchorArr.value,
    linkTopArr.value,
    scrollElementSelector.value,
  );
};

const registerScrollEvent = () => {
  activeCurrentCategory();
  getRoot()
    ?.querySelector(scrollElementSelector.value)
    .removeEventListener('scroll', activeCurrentCategory);

  getRoot()
    ?.querySelector(scrollElementSelector.value)
    .addEventListener('scroll', activeCurrentCategory);
};

const getHighlightRefValue = () => {
  const { anchorList, linkTopList } = calcNavHighlight();

  anchorArr.value = anchorList;
  linkTopArr.value = linkTopList;
};

const hidePopover = () => {
  const tooltipEle = getRoot()?.querySelector('#tooltip');
  if (popperInstance) {
    tooltipEle.style.display = 'none';
    popperInstance.destroy();
    popperInstance = null;
  }
};

const handleDocumentClick = (event) => {
  const eventPath = event.composedPath();
  const tooltipEle = getRoot()?.querySelector('#tooltip');
  const clickedIcon = eventPath.some(
    (node) => node?.classList?.contains('t-icons-view__wrapper'),
  );

  if (!eventPath.includes(tooltipEle) && !clickedIcon) {
    hidePopover();
  }
};

const handleCreateIssue = () => {
  window.open('https://github.com/Tencent/tdesign-icons/issues', '_blank');
};

onMounted(() => {
  const en = window.location.pathname.endsWith('en');
  const configCache = JSON.parse(localStorage.getItem('tdesign-icons-editor'));

  isEn.value = en;
  lang.value = en ? enUS : zhCN;
  if (configCache && !isFrameworkContent.value) {
    configuration.colorType = configCache.colorType;
    configuration.strokeTypes = configCache.strokeTypes;
    configuration.strokeWidth = configCache.strokeWidth;
    configuration.strokeColor2 = configCache.strokeColor2;
    configuration.strokeColor1 = configCache.strokeColor1;
    configuration.fillColor1 = configCache.fillColor1;
    configuration.fillColor2 = configCache.fillColor2;
  }
  applyQueryConfiguration();

  Object.keys(manifest.value).forEach((renderType) => {
    const currentIcons = manifest.value[renderType];
    const types = Object.keys(currentIcons);

    types.forEach((item) => {
      count.value += currentIcons[item].icons.length;
    });
  });

  nextTick(() => {
    initialized.value = true;
    getHighlightRefValue();
    registerScrollEvent();
    appendStyleSheet();
  });

  document.addEventListener('click', handleDocumentClick);
});

onBeforeUnmount(() => {
  document.removeEventListener('click', handleDocumentClick);
  hidePopover();
});
</script>
<style>
@import "./styles/icon-view.css";
</style>
