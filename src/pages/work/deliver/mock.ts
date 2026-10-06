// AI 模型类型定义
export type AIModel = {
  /** 模型标识（同时用于匹配后端数据源，如 zhipu / qwen / deepseek） */
  id: string;
  name: string;
  provider: string;
  description: string;
  apiBaseUrl: string;
  apiKey: string;
  /** 实际请求大模型时传给接口的模型名，如 glm-4-flash、qwen-max；不填则回退用 id */
  model?: string;
  /** 数据源标识（zhipu/qwen/gpt/claude/wenxin/deepseek），不填则从 id 或 provider 推断 */
  source?: string;
  icon: string;
  color: string;
  enabled: boolean;
};

// 对话消息类型
export type ChatMessage = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  modelId?: string;
  createTime: string;
};

// Mock 模型列表
export const mockModels: AIModel[] = [
  {
    id: 'qwen-max',
    name: '通义千问-Max',
    provider: '阿里云',
    description: '通义千问旗舰模型，适合复杂推理和长文本理解',
    apiBaseUrl: 'https://dashscope.aliyuncs.com/api/v1',
    apiKey: '',
    icon: 'Q',
    color: '#615ced',
    enabled: true,
  },
  {
    id: 'qwen-plus',
    name: '通义千问-Plus',
    provider: '阿里云',
    description: '性价比之选，适合日常对话和简单任务',
    apiBaseUrl: 'https://dashscope.aliyuncs.com/api/v1',
    apiKey: '',
    icon: 'Q',
    color: '#7c6ff0',
    enabled: true,
  },
  {
    id: 'gpt-4o',
    name: 'GPT-4o',
    provider: 'OpenAI',
    description: 'OpenAI 旗舰多模态模型，支持文本、图像、语音',
    apiBaseUrl: 'https://api.openai.com/v1',
    apiKey: '',
    icon: 'G',
    color: '#10a37f',
    enabled: true,
  },
  {
    id: 'claude-35',
    name: 'Claude 3.5 Sonnet',
    provider: 'Anthropic',
    description: '擅长代码生成和长文档分析',
    apiBaseUrl: 'https://api.anthropic.com/v1',
    apiKey: '',
    icon: 'C',
    color: '#d97757',
    enabled: true,
  },
  {
    id: 'wenxin',
    name: '文心一言',
    provider: '百度',
    description: '百度大语言模型，中文理解能力强',
    apiBaseUrl: 'https://aip.baidubce.com/v1',
    apiKey: '',
    icon: 'W',
    color: '#2932e1',
    enabled: false,
  },
  {
    id: 'deepseek',
    name: 'DeepSeek-V3',
    provider: 'DeepSeek',
    description: '深度推理模型，数学和代码能力出色',
    apiBaseUrl: 'https://api.deepseek.com/v1',
    apiKey: '',
    icon: 'D',
    color: '#4f46e5',
    enabled: true,
  },
  {
    // 注意：这里的 id 会同时作为「模型标识」和数据源 key 使用
    // 后端（services/ai.ts）按 id 前缀匹配数据源，所以此处必须用 "zhipu"
    // 真正要调用的智谱模型名通过 model 字段单独指定
    id: 'zhipu',
    name: '智谱 GLM-4-Flash',
    provider: '智谱',
    description: '高性价比模型，适合日常对话和简单任务',
    apiBaseUrl: 'https://open.bigmodel.cn/api/paas/v4',
    // 智谱的 API Key 必须放在环境变量 REACT_APP_ZHIPU_API_KEY 中，不要硬编码提交到仓库
    apiKey: process.env.REACT_APP_ZHIPU_API_KEY || '',
    model: 'glm-4-flash',
    icon: 'Z',
    color: '#7c6ff0',
    enabled: true,
  },
];

// 快捷提示词
export const quickPrompts = [
  { icon: '💡', title: '帮我写一首关于秋天的诗', desc: '创作五言律诗' },
  { icon: '📊', title: '分析这组数据的趋势', desc: '数据可视化分析' },
  { icon: '💻', title: '帮我写一个 React 组件', desc: '代码生成' },
  { icon: '📝', title: '总结这篇文章的要点', desc: '文本摘要' },
];
