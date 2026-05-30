# Obsidian Wechat Essence

微信精华消息魔法代码块 —— 在 Obsidian 中渲染微信聊天风格的消息精华。

## 安装

1. 将 `lib/main.js` + `manifest.json` 复制到 vault 的 `.obsidian/plugins/obsidian-wechat-essence/`
2. 在 Obsidian 中打开设置 → 第三方插件 → 重新加载插件后启用

## 基本用法

在代码块中指定语言为 `wechat-essence`，内部使用 YAML 格式编写数据：

````markdown
```wechat-essence
topic: 讨论标题
date: 2026-05-22 14:19
messages:
  - sender: 张三
    content: 你好
  - sender: 李四
    content: 大家好
```
````

## 字段说明

| 字段 | 必需 | 说明 |
|---|---|---|
| `topic` | 是 | 讨论主题，显示在头部和元信息栏 |
| `date` | 是 | 日期时间，格式 `YYYY-MM-DD HH:MM` |
| `organizedAt` | 否 | 整理时间，可与 date 不同 |
| `topicHide` | 否 | `true` 时隐藏主题头，日期移至元信息栏 |
| `messages` | 是 | 消息列表 |

消息字段：

| 字段 | 必需 | 说明 |
|---|---|---|
| `sender` | 是 | 发送者名称 |
| `content` | 是 | 消息内容，支持块标量语法 |
| `time` | 否 | 消息时间，为空时不显示 |
| `avatar` | 否 | 头像 URL，为空时不显示 |

## 块标量语法

多行内容使用 `|`（保留换行）：

```yaml
content: |
  第一行
  第二行
  - 列表项
```

单行内容直接写：

```yaml
content: 一句话
```

## 示例

### 基础示例

````markdown
```wechat-essence
topic: AI Agent 行业裁员与求职行情播报
date: 2026-05-22 13:52
messages:
  - sender: 群友甲
    content: |
      @所有人 行情播报，当前AI Agent大规模裁员，学习后无法求职。仅为3r会员统计，不辩论，不代表个人观点！
```
````

### 隐藏主题

````markdown
```wechat-essence
topic: 创业思维讨论
date: 2026-05-04 21:33
topicHide: true
messages:
  - sender: 群友乙
    content: |
      分享本人的一点个人创业的思维
      1. 搞钞票是从别人口袋里掏钱
      2. 做到轻松使别人心甘情愿掏钱
```
````

### 多消息 + 头像 + 时间

````markdown
```wechat-essence
topic: 项目讨论
date: 2026-05-22 12:00
messages:
  - sender: 甲
    time: 12:01
    avatar: https://example.com/avatar.png
    content: 第一句话
  - sender: 乙
    time: 12:02
    content: 第二句话
```
````

## 功能特性

- **超链接**：消息中的 `https://` 自动渲染为可点击链接，长链接自动折行
- **参与人自动推导**：从 `messages[].sender` 自动去重提取，无需手动填写
- **主题隐藏**：`topicHide: true` 可隐藏主题头，日期归入元信息栏
- **JSON 兼容**：内容以 `{` 或 `[` 开头时自动走 JSON 解析
- **多段独立讨论**：同一文件可写多个 ` ```wechat-essence ``` ` 块
- **AI 分析预留**：代码中已预留 `triggerAIAnalysis()` 方法
