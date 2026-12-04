import { translateTree } from './index';

describe('Simplified Chinese DOM localization', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  test('translates interface text and accessible attributes', () => {
    document.body.innerHTML = `
      <button title="Save">Save</button>
      <input placeholder="Search requests" />
    `;

    translateTree(document.body);

    expect(document.querySelector('button')).toHaveTextContent('保存');
    expect(document.querySelector('button')).toHaveAttribute('title', '保存');
    expect(document.querySelector('input')).toHaveAttribute('placeholder', '搜索请求');
  });

  test('does not translate user content or the response body', () => {
    document.body.innerHTML = `
      <span class="item-name">Save</span>
      <div class="CodeMirror">Save</div>
      <pre>Save</pre>
    `;

    translateTree(document.body);

    expect(document.querySelector('.item-name')).toHaveTextContent('Save');
    expect(document.querySelector('.CodeMirror')).toHaveTextContent('Save');
    expect(document.querySelector('pre')).toHaveTextContent('Save');
  });

  test('uses context-aware translations for Headers', () => {
    document.body.innerHTML = `
      <div class="request-pane"><span>Headers</span></div>
      <div class="response-pane"><span role="tab">Headers</span></div>
    `;

    translateTree(document.body);

    expect(document.querySelector('.request-pane span')).toHaveTextContent('请求头');
    expect(document.querySelector('.response-pane span')).toHaveTextContent('响应头');
  });
});
