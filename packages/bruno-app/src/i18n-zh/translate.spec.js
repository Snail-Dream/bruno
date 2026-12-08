import { translateString } from './translate';

describe('Simplified Chinese translation dictionary', () => {
  test('translates common UI labels', () => {
    expect(translateString('Save')).toBe('保存');
    expect(translateString('Collections')).toBe('集合');
    expect(translateString('Response')).toBe('响应');
    expect(translateString('About Bruno')).toBe('关于集成工具');
    expect(translateString('Bruno')).toBe('集成工具');
    expect(translateString('Welcome to Bruno')).toBe('欢迎使用集成工具');
  });

  test('preserves whitespace around a translated label', () => {
    expect(translateString('  Cancel  ')).toBe('  取消  ');
  });

  test('translates counted labels with patterns', () => {
    expect(translateString('3 requests')).toBe('3 个请求');
    expect(translateString('2 environments')).toBe('2 个环境');
  });

  test('translates open collection labels, counts and relative times', () => {
    expect(translateString('My computer')).toBe('此电脑');
    expect(translateString('Search 2 collections')).toBe('搜索 2 个集合');
    expect(translateString('Collections found in 2 locations ·')).toBe('已在 2 个位置找到集合 ·');
    expect(translateString('Closed 3m ago')).toBe('3 分钟前关闭');
    expect(translateString('Opened yesterday')).toBe('昨天打开');
    expect(translateString('Modified 4d ago')).toBe('4 天前修改');
    expect(translateString('Modified Sep 12')).toBe('9月12日修改');
  });

  test('translates open collection sentences with names and counts', () => {
    expect(translateString('3 collections found in 2 folders')).toBe('在 2 个文件夹中找到 3 个集合');
    expect(translateString('3 collections found in ~/work')).toBe('在 ~/work 中找到 3 个集合');
    expect(translateString('Open 2 collections')).toBe('打开 2 个集合');
    expect(translateString('No collection matches “orders”')).toBe('没有集合匹配“orders”');
  });

  test('returns null for unknown and user-defined content', () => {
    expect(translateString('My private collection name')).toBeNull();
    expect(translateString('')).toBeNull();
    expect(translateString(null)).toBeNull();
  });
});
