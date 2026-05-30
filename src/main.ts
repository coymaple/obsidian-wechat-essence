import { Plugin, MarkdownPostProcessorContext, Notice } from 'obsidian';

// 定义消息的数据结构
interface WechatMessage {
  sender: string;
  time: string;
  avatar?: string;
  content: string;
}


interface WechatEssenceData {
  topic: string;
  date: string;
  messages: WechatMessage[];
  organizedAt?: string;
  topicHide?: boolean;
}

export default class WeChatEssencePlugin extends Plugin {
  async onload() {
    console.log('加载 WeChat Essence 插件');
    this.injectStyles();

    // 注册魔法代码块解析器
    this.registerMarkdownCodeBlockProcessor('wechat-essence', (source, el, ctx) => {
      try {
        // 1. 解析 YAML 数据
        const data = this.parseYaml(source) as WechatEssenceData;

        // 2. 创建主容器
        const container = el.createDiv({ cls: 'wechat-essence-container' });

        // 3. 渲染主题头
        if (!data.topicHide) {
          const header = container.createDiv({ cls: 'wechat-header' });
          header.createEl('h4', { text: `📌 ${data.topic}` });
          header.createEl('span', { text: data.date, cls: 'wechat-date' });
        }

        // 3.5 元信息栏
        const meta = container.createDiv({ cls: 'wechat-meta-bar' });
        if (!data.topicHide) {
          const row = meta.createDiv({ cls: 'wechat-meta-row' });
          row.createEl('span', { text: '主题', cls: 'wechat-meta-label' });
          row.createEl('span', { text: data.topic, cls: 'wechat-meta-value' });
        }
        if (data.organizedAt) {
          const row = meta.createDiv({ cls: 'wechat-meta-row' });
          row.createEl('span', { text: '整理时间', cls: 'wechat-meta-label' });
          row.createEl('span', { text: data.organizedAt, cls: 'wechat-meta-value' });
        }
        if (data.topicHide) {
          const row = meta.createDiv({ cls: 'wechat-meta-row' });
          row.createEl('span', { text: '日期', cls: 'wechat-meta-label' });
          row.createEl('span', { text: data.date, cls: 'wechat-meta-value' });
        }
        const participants = [...new Set(data.messages.map(m => m.sender))];
        if (participants.length > 0) {
          const row = meta.createDiv({ cls: 'wechat-meta-row' });
          row.createEl('span', { text: '参与人', cls: 'wechat-meta-label' });
          row.createEl('span', { text: participants.join('、'), cls: 'wechat-meta-value' });
        }

        // 分割线
        container.createDiv({ cls: 'wechat-divider' });

        // 4. 遍历并渲染每条消息
        const messageList = container.createDiv({ cls: 'wechat-message-list' });
        data.messages.forEach(msg => {
          const row = messageList.createDiv({ cls: 'wechat-message-row' });
          
          // 头像
          if (msg.avatar) {
            row.createDiv({ cls: 'wechat-avatar' }).createEl('img', { attr: { src: msg.avatar } });
          }

          // 发送者信息（在气泡上方）
          const info = row.createDiv({ cls: 'wechat-message-info' });
          info.createEl('span', { text: msg.sender, cls: 'wechat-sender' });
          if (msg.time) {
            info.createEl('span', { text: msg.time, cls: 'wechat-msg-time' });
          }

          // 消息气泡
          const bubble = row.createDiv({ cls: 'wechat-bubble' });
          const contentEl = bubble.createDiv({ cls: 'wechat-content' });
          contentEl.innerHTML = this.renderContent(msg.content);
        });

        // 5. 添加 AI 分析按钮
        // const aiBtn = container.createEl('button', { text: '✨ 点击 AI 综合分析', cls: 'wechat-ai-btn' });
        // aiBtn.onclick = () => {
        //   this.triggerAIAnalysis(data, el);
        // };

      } catch (e) {
        el.createEl('pre', { text: 'WeChat Essence 解析失败，请检查 YAML 格式。\n' + e });
      }
    });
  }

  injectStyles() {
    const style = document.createElement('style');
    style.textContent = `
.wechat-essence-container {
  background-color: var(--background-secondary);
  border-radius: 10px;
  padding: 12px;
  margin: 10px 0;
  border: 1px solid var(--background-modifier-border);
}
.wechat-header {
  border-bottom: 1px solid var(--background-modifier-border);
  padding-bottom: 10px;
  margin-bottom: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.wechat-header h4 { margin: 0; color: var(--text-normal); }
.wechat-date { font-size: 0.85em; color: var(--text-muted); }
.wechat-meta-bar {
  margin-bottom: 8px;
}
.wechat-meta-row {
  display: flex;
  gap: 6px;
  margin-bottom: 4px;
  font-size: 0.85em;
}
.wechat-meta-row:last-child {
  margin-bottom: 0;
}
.wechat-meta-label {
  font-weight: 600;
  color: var(--text-normal);
  white-space: nowrap;
}
.wechat-meta-label::after {
  content: '：';
}
.wechat-meta-value {
  color: var(--text-muted);
}
.wechat-divider {
  height: 1px;
  background-color: var(--background-modifier-border);
  margin: 10px 0;
}
.wechat-message-row {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 12px;
  margin-bottom: 20px;
  align-items: flex-start;
}
.wechat-message-row:last-child {
  margin-bottom: 0;
}
.wechat-avatar img {
  width: 40px;
  height: 40px;
  border-radius: 6px;
  object-fit: cover;
  display: block;
}
.wechat-message-info {
  display: flex;
  align-items: baseline;
  gap: 8px;
  width: 100%;
}
.wechat-sender {
  font-weight: 600;
  font-size: 0.85em;
  color: var(--text-normal);
}
.wechat-msg-time {
  font-size: 0.75em;
  color: var(--text-muted);
}
.wechat-bubble {
  background-color: #95ec69;
  color: #000;
  padding: 10px 14px;
  border-radius: 8px;
  max-width: 80%;
  position: relative;
}
.wechat-content {
  font-size: 0.95em;
  line-height: 1.5;
  white-space: pre-wrap;
  word-break: break-all;
  overflow-wrap: break-word;
}
.wechat-content a {
  color: var(--link-color, #1890ff);
  text-decoration: underline;
}
.wechat-content a:hover {
  color: var(--link-color-hover, #40a9ff);
}
.wechat-ai-btn {
  width: 100%;
  padding: 8px;
  margin-top: 10px;
  background-color: var(--interactive-accent);
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
.wechat-ai-btn:hover { opacity: 0.9; }
`;
    document.head.appendChild(style);
  }

  parseYaml(source: string): any {
    const trimmed = source.trim();
    if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
      return JSON.parse(trimmed);
    }
    return this.parseSimpleYaml(trimmed);
  }

  parseSimpleYaml(source: string): any {
    const result: any = {};
    const lines = source.split('\n').map(l => l.replace(/\t/g, '  '));
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();
      if (trimmed === '' || trimmed.startsWith('#')) { i++; continue; }
      const indent = line.search(/\S/);
      if (indent > 0) break;

      const colonIdx = trimmed.indexOf(': ');
      if (colonIdx >= 0) {
        const key = trimmed.slice(0, colonIdx).trim();
        const val = trimmed.slice(colonIdx + 2).trim();
        if (val === '') {
          i++;
          i = this.parseArrayOrObject(lines, i, indent + 2, result, key);
        } else {
          result[key] = this.parseScalar(val);
          i++;
        }
      } else if (trimmed.endsWith(':')) {
        const key = trimmed.slice(0, -1).trim();
        i++;
        i = this.parseArrayOrObject(lines, i, indent + 2, result, key);
      } else {
        i++;
      }
    }
    return result;
  }

  parseArrayOrObject(lines: string[], i: number, baseIndent: number, parent: any, key: string): number {
    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();
      if (trimmed === '' || trimmed.startsWith('#')) { i++; continue; }
      const indent = line.search(/\S/);
      if (indent < baseIndent) break;

      if (trimmed.startsWith('- ')) {
        const arr: any[] = [];
        parent[key] = arr;
        return this.parseArrayItems(lines, i, indent, arr);
      }

      const obj: any = {};
      parent[key] = obj;
      return this.parseObjectBody(lines, i, indent, obj);
    }
    parent[key] = {};
    return i;
  }

  parseObjectBody(lines: string[], i: number, baseIndent: number, obj: any): number {
    let lastKey: string | null = null;
    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();
      if (trimmed === '' || trimmed.startsWith('#')) { i++; continue; }
      const indent = line.search(/\S/);
      if (indent < baseIndent) break;

      const colonIdx = trimmed.indexOf(': ');
      if (colonIdx >= 0) {
        const key = trimmed.slice(0, colonIdx).trim();
        const val = trimmed.slice(colonIdx + 2).trim();
        if (val === '') {
          lastKey = null;
          i++;
          i = this.parseArrayOrObject(lines, i, indent + 2, obj, key);
        } else if (val === '|' || val === '>') {
          lastKey = key;
          const result = this.parseBlockScalar(lines, i + 1, indent + 2, val);
          obj[key] = result.value;
          i = result.nextIndex;
        } else {
          lastKey = key;
          obj[key] = this.parseScalar(val);
          i++;
        }
      } else if (trimmed.endsWith(':')) {
        const key = trimmed.slice(0, -1).trim();
        lastKey = null;
        i++;
        i = this.parseArrayOrObject(lines, i, indent + 2, obj, key);
      } else if (lastKey && typeof obj[lastKey] === 'string') {
        obj[lastKey] += '\n' + trimmed;
        i++;
      } else {
        i++;
      }
    }
    return i;
  }

  parseArrayItems(lines: string[], i: number, itemIndent: number, arr: any[]): number {
    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();
      if (trimmed === '' || trimmed.startsWith('#')) { i++; continue; }
      const indent = line.search(/\S/);

      if (trimmed.startsWith('- ')) {
        if (indent !== itemIndent) break;
        const item: any = {};
        arr.push(item);
        const rest = trimmed.slice(2).trim();
        const colonIdx = rest.indexOf(': ');
        if (colonIdx >= 0) {
          const key = rest.slice(0, colonIdx).trim();
          const val = rest.slice(colonIdx + 2).trim();
          if (val === '') {
            i++;
            i = this.parseArrayOrObject(lines, i, indent + 2, item, key);
          } else {
            item[key] = this.parseScalar(val);
            i++;
          }
        } else if (rest.endsWith(':')) {
          const key = rest.slice(0, -1).trim();
          i++;
          i = this.parseArrayOrObject(lines, i, indent + 2, item, key);
        } else {
          i++;
        }

        let subLastKey: string | null = null;
        while (i < lines.length) {
          const subLine = lines[i];
          const subTrimmed = subLine.trim();
          if (subTrimmed === '' || subTrimmed.startsWith('#')) { i++; continue; }
          const subIndent = subLine.search(/\S/);
          if (subIndent < itemIndent + 2) break;
          if (subTrimmed.startsWith('- ') && subIndent === itemIndent) break;

          const subColon = subTrimmed.indexOf(': ');
          if (subColon >= 0) {
            const subKey = subTrimmed.slice(0, subColon).trim();
            const subVal = subTrimmed.slice(subColon + 2).trim();
            if (subVal === '') {
              subLastKey = null;
              i++;
              i = this.parseArrayOrObject(lines, i, subIndent + 2, item, subKey);
            } else if (subVal === '|' || subVal === '>') {
              subLastKey = subKey;
              const result = this.parseBlockScalar(lines, i + 1, subIndent + 2, subVal);
              item[subKey] = result.value;
              i = result.nextIndex;
            } else {
              subLastKey = subKey;
              item[subKey] = this.parseScalar(subVal);
              i++;
            }
          } else if (subTrimmed.endsWith(':')) {
            const subKey = subTrimmed.slice(0, -1).trim();
            subLastKey = null;
            i++;
            i = this.parseArrayOrObject(lines, i, subIndent + 2, item, subKey);
          } else if (subLastKey && typeof item[subLastKey] === 'string') {
            item[subLastKey] += '\n' + subTrimmed;
            i++;
          } else {
            i++;
          }
        }
      } else {
        break;
      }
    }
    return i;
  }

  parseBlockScalar(lines: string[], i: number, baseIndent: number, mode: string): { value: string; nextIndex: number } {
    const parts: string[] = [];
    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();
      if (trimmed === '') {
        if (mode === '>') parts.push('');
        i++;
        continue;
      }
      if (trimmed.startsWith('#')) { i++; continue; }
      const indent = line.search(/\S/);
      if (indent < baseIndent) break;
      parts.push(trimmed);
      i++;
    }
    const value = mode === '>' ? parts.join(' ') : parts.join('\n');
    return { value, nextIndex: i };
  }

  renderContent(text: string): string {
    const escaped = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const urlRegex = /(https?:\/\/[^\s<>"'\u3000-\u303f\uff00-\uffef\u4e00-\u9fff，；：）】」』》]+)/g;
    return escaped.replace(urlRegex, (url) => {
      return `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`;
    });
  }

  parseScalar(val: string): any {
    if (val === 'true') return true;
    if (val === 'false') return false;
    if (val === 'null' || val === '~') return null;
    const num = Number(val);
    if (!isNaN(num) && val.trim() !== '') return num;
    return val;
  }

  // 触发 AI 分析的逻辑
  triggerAIAnalysis(data: WechatEssenceData, el: HTMLElement) {
    // 提取所有聊天内容拼接成文本
    const chatText = data.messages.map(m => `${m.sender}: ${m.content}`).join('\n');
    const prompt = `请对以下微信群精华消息进行综合分析，提取核心结论和待办事项：\n${chatText}`;
    
    // 这里可以对接你喜欢的 AI 插件接口，或者弹出提示
    new Notice('正在调用 AI 进行分析...');
    console.log('发送给 AI 的提示词:', prompt);
    // 实际开发中，你可以将分析结果动态插入到 el 下方
  }

  onunload() {
    console.log('卸载 WeChat Essence 插件');
  }
}