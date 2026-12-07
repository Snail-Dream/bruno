import { translateString } from './translate';

const TRANSLATABLE_ATTRIBUTES = ['placeholder', 'title', 'aria-label'];

// Never translate user content, source text, or rendered data.
const USER_CONTENT_SELECTOR = [
  'script',
  'style',
  'noscript',
  '.CodeMirror',
  '.cm-editor',
  '.monaco-editor',
  '[contenteditable]',
  '.ProseMirror',
  'textarea',
  'pre',
  'code',
  // Keep data cells untouched; fixed UI labels such as keybinding tables still translate.
  'tbody td:not(.tables-container td)',
  '.markdown-body',
  '.collection-name',
  '.collection-path',
  '.collection-list-row-name',
  '.collection-list-row-path',
  '.collection-remote',
  '.item-name',
  '.folder-name',
  '.request-name',
  '.env-name',
  '.environment-name',
  '.breadcrumbs',
  '.breadcrumb-container',
  '[data-no-i18n]'
].join(',');

const WORKSPACE_NAME_SELECTOR = '.workspace-name,.workspace-item';
const BUILTIN_WORKSPACE_NAMES = new Set([
  'Default Workspace',
  'My Workspace',
  'Create workspace',
  'Open workspace',
  'Import workspace',
  'Manage workspaces'
]);

let observer;

const isUserTabName = (element) => {
  const tabName = element.closest('.tab-name');
  if (!tabName) return false;

  const icon = tabName.previousElementSibling;
  return !icon || !icon.classList.contains('special-tab-icon') || icon.classList.contains('tabler-icon-folder');
};

const translateHeadersLabel = (element) => {
  if (!element.closest('.response-pane')) return '请求头';
  return element.closest('[role="tab"]') ? '响应头' : '标头';
};

const translateTextNode = (node) => {
  const parent = node.parentElement;
  if (!parent || parent.closest(USER_CONTENT_SELECTOR) || isUserTabName(parent)) return;

  const key = node.nodeValue?.trim();
  if (!key) return;

  if (parent.closest(WORKSPACE_NAME_SELECTOR) && !BUILTIN_WORKSPACE_NAMES.has(key)) return;

  if (key === 'Headers') {
    node.nodeValue = node.nodeValue.replace(key, () => translateHeadersLabel(parent));
    return;
  }

  const translated = translateString(node.nodeValue);
  if (translated !== null) node.nodeValue = translated;
};

const translateAttribute = (element, name) => {
  // Translate placeholders on textareas themselves, but never attributes inside user content.
  const scope = element.tagName === 'TEXTAREA' ? element.parentElement : element;
  if (scope?.closest(USER_CONTENT_SELECTOR)) return;

  const translated = translateString(element.getAttribute(name));
  if (translated !== null) element.setAttribute(name, translated);
};

export const translateTree = (root) => {
  if (!root) return;

  if (root.nodeType === Node.TEXT_NODE) {
    translateTextNode(root);
    return;
  }

  if (root.nodeType !== Node.ELEMENT_NODE) return;

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  let node = root;

  while (node) {
    if (node.nodeType === Node.TEXT_NODE) {
      translateTextNode(node);
    } else {
      TRANSLATABLE_ATTRIBUTES.forEach((name) => {
        if (node.hasAttribute(name)) translateAttribute(node, name);
      });
    }
    node = walker.nextNode();
  }
};

const startObserver = () => {
  if (observer) return;

  observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === 'childList') {
        mutation.addedNodes.forEach(translateTree);
      } else if (mutation.type === 'characterData') {
        translateTextNode(mutation.target);
      } else if (mutation.attributeName) {
        translateAttribute(mutation.target, mutation.attributeName);
      }
    }
  });

  observer.observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: TRANSLATABLE_ATTRIBUTES
  });

  translateTree(document.body);
};

export const startChineseLocalization = () => {
  if (typeof document === 'undefined') return () => {};

  document.documentElement.lang = 'zh-CN';

  if (document.body) {
    startObserver();
  } else {
    document.addEventListener('DOMContentLoaded', startObserver, { once: true });
  }

  return () => {
    observer?.disconnect();
    observer = undefined;
  };
};
