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
}

export default class WeChatEssencePlugin extends Plugin {
  async onload() {
    console.log('加载 WeChat Essence 插件');

    // 注册魔法代码块解析器
    this.registerMarkdownCodeBlockProcessor('wechat-essence', (source, el, ctx) => {
      try {
        // 1. 解析 YAML 数据
        const data = this.parseYaml(source) as WechatEssenceData;

        // 2. 创建主容器
        const container = el.createDiv({ cls: 'wechat-essence-container' });

        // 3. 渲染主题头
        const header = container.createDiv({ cls: 'wechat-header' });
        header.createEl('h4', { text: `📌 ${data.topic}` });
        header.createEl('span', { text: data.date, cls: 'wechat-date' });

        // 4. 遍历并渲染每条消息
        const messageList = container.createDiv({ cls: 'wechat-message-list' });
        data.messages.forEach(msg => {
          const row = messageList.createDiv({ cls: 'wechat-message-row' });
          
          // 头像
          const avatarDiv = row.createDiv({ cls: 'wechat-avatar' });
          if (msg.avatar) {
            avatarDiv.createEl('img', { attr: { src: msg.avatar } });
          }

          // 消息气泡
          const bubble = row.createDiv({ cls: 'wechat-bubble' });
          bubble.createDiv({ cls: 'wechat-meta', text: `${msg.sender}  ${msg.time}` });
          bubble.createDiv({ cls: 'wechat-content', text: msg.content });
        });

        // 5. 添加 AI 分析按钮
        const aiBtn = container.createEl('button', { text: '✨ 点击 AI 综合分析', cls: 'wechat-ai-btn' });
        aiBtn.onclick = () => {
          this.triggerAIAnalysis(data, el);
        };

      } catch (e) {
        el.createEl('pre', { text: 'WeChat Essence 解析失败，请检查 YAML 格式。\n' + e });
      }
    });
  }

  // 简单的 YAML 解析辅助函数（实际开发建议引入 js-yaml 库）
  parseYaml(source: string): any {
    // 这里为了演示方便，实际项目中请安装并引入 'js-yaml'
    // return yaml.load(source);
    return JSON.parse(source); // 如果你更习惯用 JSON 格式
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