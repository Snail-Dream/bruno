import { translateString } from './translate';

describe('Simplified Chinese translation dictionary', () => {
  test('translates common UI labels', () => {
    expect(translateString('Save')).toBe('保存');
    expect(translateString('Collections')).toBe('集合');
    expect(translateString('Response')).toBe('响应');
  });

  test('preserves whitespace around a translated label', () => {
    expect(translateString('  Cancel  ')).toBe('  取消  ');
  });

  test('translates counted labels with patterns', () => {
    expect(translateString('3 requests')).toBe('3 个请求');
    expect(translateString('2 environments')).toBe('2 个环境');
  });

  test('returns null for unknown and user-defined content', () => {
    expect(translateString('My private collection name')).toBeNull();
    expect(translateString('')).toBeNull();
    expect(translateString(null)).toBeNull();
  });
});
