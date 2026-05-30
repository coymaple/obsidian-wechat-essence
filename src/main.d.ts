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
    organizedAt?: string;
    topicHide?: boolean;
}
export default class WeChatEssencePlugin extends Plugin {
    onload(): Promise<void>;
    injectStyles(): void;
    parseYaml(source: string): any;
    parseSimpleYaml(source: string): any;
    parseArrayOrObject(lines: string[], i: number, baseIndent: number, parent: any, key: string): number;
    parseObjectBody(lines: string[], i: number, baseIndent: number, obj: any): number;
    parseArrayItems(lines: string[], i: number, itemIndent: number, arr: any[]): number;
    parseBlockScalar(lines: string[], i: number, baseIndent: number, mode: string): {
        value: string;
        nextIndex: number;
    };
    parseScalar(val: string): any;
    triggerAIAnalysis(data: WechatEssenceData, el: HTMLElement): void;
    onunload(): void;
}
export {};
