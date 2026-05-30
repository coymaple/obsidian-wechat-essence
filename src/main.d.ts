import { Plugin } from 'obsidian';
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
    onload(): Promise<void>;
    parseYaml(source: string): any;
    triggerAIAnalysis(data: WechatEssenceData, el: HTMLElement): void;
    onunload(): void;
}
export {};
