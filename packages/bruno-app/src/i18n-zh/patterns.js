const RELATIVE_UNITS = {
  m: '分钟',
  h: '小时',
  d: '天',
  w: '周'
};

const SHORT_MONTHS = {
  Jan: '1月',
  Feb: '2月',
  Mar: '3月',
  Apr: '4月',
  May: '5月',
  Jun: '6月',
  Jul: '7月',
  Aug: '8月',
  Sep: '9月',
  Oct: '10月',
  Nov: '11月',
  Dec: '12月'
};

const LAST_USE_LABELS = {
  Closed: '关闭',
  Opened: '打开',
  Modified: '修改'
};

const translateShortDate = (text) => {
  const match = text.match(/^([A-Z][a-z]{2}) (\d{1,2})(?:, (\d{4}))?$/);
  if (!match || !SHORT_MONTHS[match[1]]) return null;
  const date = `${SHORT_MONTHS[match[1]]}${match[2]}日`;
  return match[3] ? `${match[3]}年${date}` : date;
};

const translateRelativeTime = (text) => {
  if (text === 'just now') return '刚刚';
  if (text === 'yesterday') return '昨天';

  const relative = text.match(/^(\d+)([mhdw]) ago$/);
  if (relative && RELATIVE_UNITS[relative[2]]) {
    return `${relative[1]} ${RELATIVE_UNITS[relative[2]]}前`;
  }

  return translateShortDate(text);
};

const translatePlace = (text) => {
  if (text === 'this computer') return '整台电脑';
  if (text === 'its default locations') return '默认位置';

  const count = text.match(/^(\d+) locations?$/);
  return count ? `${count[1]} 个位置` : text;
};

// 带数量、时间或位置信息的拼接文字。
const PATTERNS = [
  [/^(\d+) requests? in collection$/, (m) => `集合中有 ${m[1]} 个请求`],
  [/^(\d+) out of (\d+) requests in the collection loaded$/, (m) => `已加载集合中 ${m[2]} 个请求里的 ${m[1]} 个`],
  [/^(\d+) environments?$/, (m) => `${m[1]} 个环境`],
  [/^(\d+) collections?$/, (m) => `${m[1]} 个集合`],
  [/^(\d+) locations?$/, (m) => `${m[1]} 个位置`],
  [/^(\d+) folders?$/, (m) => `${m[1]} 个文件夹`],
  [/^(\d+) found$/, (m) => `找到 ${m[1]} 个`],
  [/^Search (\d+) collections?$/, (m) => `搜索 ${m[1]} 个集合`],
  [/^Searching (\d+) locations?…$/, (m) => `正在搜索 ${m[1]} 个位置…`],
  [/^Collections found in (\d+) locations? ·$/, (m) => `已在 ${m[1]} 个位置找到集合 ·`],
  [/^(\d+) collections? found in (\d+) folders?$/, (m) => `在 ${m[2]} 个文件夹中找到 ${m[1]} 个集合`],
  [/^(\d+) collections? found in (.+)$/, (m) => `在 ${m[2]} 中找到 ${m[1]} 个集合`],
  [/^Open (\d+) collections?$/, (m) => `打开 ${m[1]} 个集合`],
  [/^(\d+) collections? already open in this workspace (?:isn’t|aren’t) shown\.$/, (m) => `此工作区中已打开的 ${m[1]} 个集合未显示。`],
  [/^No collection matches “(.+)”$/, (m) => `没有集合匹配“${m[1]}”`],
  [/^Bruno searched (.+)\. Open a collection folder from anywhere, or add more places to search\.$/, (m) => `Bruno 已搜索${translatePlace(m[1])}。可以从任意位置打开集合文件夹，或添加更多搜索位置。`],
  [/^Looking for collections in (.+)…$/, (m) => `正在 ${m[1]} 中查找集合…`],
  [/^(\d+) requests?$/, (m) => `${m[1]} 个请求`],
  [/^(Closed|Opened|Modified) (.+)$/, (m) => {
    const relativeTime = translateRelativeTime(m[2]);
    return relativeTime ? `${relativeTime}${LAST_USE_LABELS[m[1]]}` : null;
  }]
];

export const translatePattern = (text) => {
  for (const [pattern, format] of PATTERNS) {
    const match = text.match(pattern);
    if (match) return format(match);
  }
  return null;
};

// React 把复数的 “s” 渲染成单独的文本节点，名词译成中文后要清掉它。
const COUNTED_NOUNS = new Set(['个集合环境', '个全局环境']);

export const isPluralSuffix = (node) =>
  node.nodeValue === 's' && COUNTED_NOUNS.has(node.previousSibling?.nodeValue?.trim());
