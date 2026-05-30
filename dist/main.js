var O=Object.create,g=Object.defineProperty,E=Object.getPrototypeOf,W=Object.prototype.hasOwnProperty,S=Object.getOwnPropertyNames,A=Object.getOwnPropertyDescriptor;var k=h=>g(h,"__esModule",{value:!0});var D=(h,t)=>{for(var e in t)g(h,e,{get:t[e],enumerable:!0})},j=(h,t,e)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of S(t))!W.call(h,o)&&o!=="default"&&g(h,o,{get:()=>t[o],enumerable:!(e=A(t,o))||e.enumerable});return h},I=h=>j(k(g(h!=null?O(E(h)):{},"default",h&&h.__esModule&&"default"in h?{get:()=>h.default,enumerable:!0}:{value:h,enumerable:!0})),h);k(exports);D(exports,{default:()=>C});var w=I(require("obsidian")),v=class extends w.Plugin{async onload(){console.log("\u52A0\u8F7D WeChat Essence \u63D2\u4EF6"),this.injectStyles(),this.registerMarkdownCodeBlockProcessor("wechat-essence",(t,e,o)=>{try{let r=this.parseYaml(t),s=e.createDiv({cls:"wechat-essence-container"});if(!r.topicHide){let a=s.createDiv({cls:"wechat-header"});a.createEl("h4",{text:`\u{1F4CC} ${r.topic}`}),a.createEl("span",{text:r.date,cls:"wechat-date"})}let i=s.createDiv({cls:"wechat-meta-bar"});if(!r.topicHide){let a=i.createDiv({cls:"wechat-meta-row"});a.createEl("span",{text:"\u4E3B\u9898",cls:"wechat-meta-label"}),a.createEl("span",{text:r.topic,cls:"wechat-meta-value"})}if(r.organizedAt){let a=i.createDiv({cls:"wechat-meta-row"});a.createEl("span",{text:"\u6574\u7406\u65F6\u95F4",cls:"wechat-meta-label"}),a.createEl("span",{text:r.organizedAt,cls:"wechat-meta-value"})}if(r.topicHide){let a=i.createDiv({cls:"wechat-meta-row"});a.createEl("span",{text:"\u65E5\u671F",cls:"wechat-meta-label"}),a.createEl("span",{text:r.date,cls:"wechat-meta-value"})}let c=[...new Set(r.messages.map(a=>a.sender))];if(c.length>0){let a=i.createDiv({cls:"wechat-meta-row"});a.createEl("span",{text:"\u53C2\u4E0E\u4EBA",cls:"wechat-meta-label"}),a.createEl("span",{text:c.join("\u3001"),cls:"wechat-meta-value"})}s.createDiv({cls:"wechat-divider"});let n=s.createDiv({cls:"wechat-message-list"});r.messages.forEach(a=>{let l=n.createDiv({cls:"wechat-message-row"});a.avatar&&l.createDiv({cls:"wechat-avatar"}).createEl("img",{attr:{src:a.avatar}});let m=l.createDiv({cls:"wechat-message-info"});m.createEl("span",{text:a.sender,cls:"wechat-sender"}),a.time&&m.createEl("span",{text:a.time,cls:"wechat-msg-time"});let d=l.createDiv({cls:"wechat-bubble"}).createDiv({cls:"wechat-content"});d.innerHTML=this.renderContent(a.content)})}catch(r){e.createEl("pre",{text:`WeChat Essence \u89E3\u6790\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5 YAML \u683C\u5F0F\u3002
`+r})}})}injectStyles(){let t=document.createElement("style");t.textContent=`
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
  content: '\uFF1A';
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
`,document.head.appendChild(t)}parseYaml(t){let e=t.trim();return e.startsWith("{")||e.startsWith("[")?JSON.parse(e):this.parseSimpleYaml(e)}parseSimpleYaml(t){let e={},o=t.split(`
`).map(s=>s.replace(/\t/g,"  ")),r=0;for(;r<o.length;){let s=o[r],i=s.trim();if(i===""||i.startsWith("#")){r++;continue}let c=s.search(/\S/);if(c>0)break;let n=i.indexOf(": ");if(n>=0){let a=i.slice(0,n).trim(),l=i.slice(n+2).trim();l===""?(r++,r=this.parseArrayOrObject(o,r,c+2,e,a)):(e[a]=this.parseScalar(l),r++)}else if(i.endsWith(":")){let a=i.slice(0,-1).trim();r++,r=this.parseArrayOrObject(o,r,c+2,e,a)}else r++}return e}parseArrayOrObject(t,e,o,r,s){for(;e<t.length;){let i=t[e],c=i.trim();if(c===""||c.startsWith("#")){e++;continue}let n=i.search(/\S/);if(n<o)break;if(c.startsWith("- ")){let l=[];return r[s]=l,this.parseArrayItems(t,e,n,l)}let a={};return r[s]=a,this.parseObjectBody(t,e,n,a)}return r[s]={},e}parseObjectBody(t,e,o,r){let s=null;for(;e<t.length;){let i=t[e],c=i.trim();if(c===""||c.startsWith("#")){e++;continue}let n=i.search(/\S/);if(n<o)break;let a=c.indexOf(": ");if(a>=0){let l=c.slice(0,a).trim(),m=c.slice(a+2).trim();if(m==="")s=null,e++,e=this.parseArrayOrObject(t,e,n+2,r,l);else if(m==="|"||m===">"){s=l;let p=this.parseBlockScalar(t,e+1,n+2,m);r[l]=p.value,e=p.nextIndex}else s=l,r[l]=this.parseScalar(m),e++}else if(c.endsWith(":")){let l=c.slice(0,-1).trim();s=null,e++,e=this.parseArrayOrObject(t,e,n+2,r,l)}else s&&typeof r[s]=="string"&&(r[s]+=`
`+c),e++}return e}parseArrayItems(t,e,o,r){for(;e<t.length;){let s=t[e],i=s.trim();if(i===""||i.startsWith("#")){e++;continue}let c=s.search(/\S/);if(i.startsWith("- ")){if(c!==o)break;let n={};r.push(n);let a=i.slice(2).trim(),l=a.indexOf(": ");if(l>=0){let p=a.slice(0,l).trim(),d=a.slice(l+2).trim();d===""?(e++,e=this.parseArrayOrObject(t,e,c+2,n,p)):(n[p]=this.parseScalar(d),e++)}else if(a.endsWith(":")){let p=a.slice(0,-1).trim();e++,e=this.parseArrayOrObject(t,e,c+2,n,p)}else e++;let m=null;for(;e<t.length;){let p=t[e],d=p.trim();if(d===""||d.startsWith("#")){e++;continue}let f=p.search(/\S/);if(f<o+2||d.startsWith("- ")&&f===o)break;let x=d.indexOf(": ");if(x>=0){let u=d.slice(0,x).trim(),b=d.slice(x+2).trim();if(b==="")m=null,e++,e=this.parseArrayOrObject(t,e,f+2,n,u);else if(b==="|"||b===">"){m=u;let y=this.parseBlockScalar(t,e+1,f+2,b);n[u]=y.value,e=y.nextIndex}else m=u,n[u]=this.parseScalar(b),e++}else if(d.endsWith(":")){let u=d.slice(0,-1).trim();m=null,e++,e=this.parseArrayOrObject(t,e,f+2,n,u)}else m&&typeof n[m]=="string"&&(n[m]+=`
`+d),e++}}else break}return e}parseBlockScalar(t,e,o,r){let s=[];for(;e<t.length;){let c=t[e],n=c.trim();if(n===""){r===">"&&s.push(""),e++;continue}if(n.startsWith("#")){e++;continue}if(c.search(/\S/)<o)break;s.push(n),e++}return{value:r===">"?s.join(" "):s.join(`
`),nextIndex:e}}renderContent(t){let e=t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),o=/(https?:\/\/[^\s<>"'\u3000-\u303f\uff00-\uffef\u4e00-\u9fff，；：）】」』》]+)/g;return e.replace(o,r=>`<a href="${r}" target="_blank" rel="noopener noreferrer">${r}</a>`)}parseScalar(t){if(t==="true")return!0;if(t==="false")return!1;if(t==="null"||t==="~")return null;let e=Number(t);return!isNaN(e)&&t.trim()!==""?e:t}triggerAIAnalysis(t,e){let r=`\u8BF7\u5BF9\u4EE5\u4E0B\u5FAE\u4FE1\u7FA4\u7CBE\u534E\u6D88\u606F\u8FDB\u884C\u7EFC\u5408\u5206\u6790\uFF0C\u63D0\u53D6\u6838\u5FC3\u7ED3\u8BBA\u548C\u5F85\u529E\u4E8B\u9879\uFF1A
${t.messages.map(s=>`${s.sender}: ${s.content}`).join(`
`)}`;new w.Notice("\u6B63\u5728\u8C03\u7528 AI \u8FDB\u884C\u5206\u6790..."),console.log("\u53D1\u9001\u7ED9 AI \u7684\u63D0\u793A\u8BCD:",r)}onunload(){console.log("\u5378\u8F7D WeChat Essence \u63D2\u4EF6")}},C=v;
