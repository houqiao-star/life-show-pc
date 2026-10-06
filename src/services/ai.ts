import { request } from 'umi';

// AI 模型对话请求参数
export interface AIChatRequest {
  model: string;
  messages: {
    role: 'user' | 'assistant';
    content: string;
  }[];
  temperature?: number;
  max_tokens?: number;
}

// AI 模型对话响应
export interface AIChatResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: {
    index: number;
    message: {
      role: 'assistant';
      content: string;
    };
    finish_reason: string;
  }[];
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

// AI 服务配置
const aiConfig = {
  // 通义千问 (阿里云)
  qwen: {
    baseUrl: 'https://dashscope.aliyuncs.com/api/v1',
    headers: {
      Authorization: `Bearer ${process.env.REACT_APP_QWEN_API_KEY || ''}`,
      'Content-Type': 'application/json',
    },
  },
  // GPT-4o (OpenAI)
  gpt: {
    baseUrl: 'https://api.openai.com/v1',
    headers: {
      Authorization: `Bearer ${process.env.REACT_APP_OPENAI_API_KEY || ''}`,
      'Content-Type': 'application/json',
    },
  },
  // Claude 3.5 (Anthropic)
  claude: {
    baseUrl: 'https://api.anthropic.com/v1',
    headers: {
      'x-api-key': process.env.REACT_APP_ANTHROPIC_API_KEY || '',
      'Content-Type': 'application/json',
      'anthropic-version': '2023-06-01',
    },
  },
  // 文心一言 (百度)
  wenxin: {
    baseUrl: 'https://aip.baidubce.com/v1',
    headers: {
      Authorization: `Bearer ${process.env.REACT_APP_WENXIN_API_KEY || ''}`,
      'Content-Type': 'application/json',
    },
  },
  // DeepSeek-V3 (DeepSeek)
  deepseek: {
    baseUrl: 'https://api.deepseek.com/v1',
    headers: {
      Authorization: `Bearer ${process.env.REACT_APP_DEEPSEEK_API_KEY || ''}`,
      'Content-Type': 'application/json',
    },
  },
  // 智谱 GLM (https://open.bigmodel.cn)
  zhipu: {
    baseUrl: 'https://open.bigmodel.cn/api/paas/v4',
    headers: {
      // 智谱支持直接使用 API Key 鉴权（Bearer + Key），也支持 JWT，这里用最简单的 Key 方式
      Authorization: `Bearer ${process.env.REACT_APP_ZHIPU_API_KEY || ''}`,
      'Content-Type': 'application/json',
    },
  },
};

// 通义千问对话
export async function qwenChat(requestData: AIChatRequest): Promise<AIChatResponse> {
  const config = aiConfig.qwen;
  const response = await request(`${config.baseUrl}/chat/completions`, {
    method: 'POST',
    headers: config.headers,
    data: {
      model: requestData.model,
      messages: requestData.messages,
      temperature: requestData.temperature || 0.7,
      max_tokens: requestData.max_tokens || 1024,
    },
  });
  return response;
}

// GPT-4o 对话
export async function gptChat(requestData: AIChatRequest): Promise<AIChatResponse> {
  const config = aiConfig.gpt;
  const response = await request(`${config.baseUrl}/chat/completions`, {
    method: 'POST',
    headers: config.headers,
    data: {
      model: requestData.model,
      messages: requestData.messages,
      temperature: requestData.temperature || 0.7,
      max_tokens: requestData.max_tokens || 1024,
    },
  });
  return response;
}

// Claude 3.5 对话
export async function claudeChat(requestData: AIChatRequest): Promise<AIChatResponse> {
  const config = aiConfig.claude;
  const response = await request(`${config.baseUrl}/messages`, {
    method: 'POST',
    headers: config.headers,
    data: {
      model: requestData.model,
      messages: requestData.messages,
      temperature: requestData.temperature || 0.7,
      max_tokens: requestData.max_tokens || 1024,
    },
  });
  return response;
}

// 文心一言对话
export async function wenxinChat(requestData: AIChatRequest): Promise<AIChatResponse> {
  const config = aiConfig.wenxin;
  const response = await request(`${config.baseUrl}/completions`, {
    method: 'POST',
    headers: config.headers,
    data: {
      model: requestData.model,
      messages: requestData.messages,
      temperature: requestData.temperature || 0.7,
      max_tokens: requestData.max_tokens || 1024,
    },
  });
  return response;
}

// DeepSeek-V3 对话
export async function deepseekChat(requestData: AIChatRequest): Promise<AIChatResponse> {
  const config = aiConfig.deepseek;
  const response = await request(`${config.baseUrl}/chat/completions`, {
    method: 'POST',
    headers: config.headers,
    data: {
      model: requestData.model,
      messages: requestData.messages,
      temperature: requestData.temperature || 0.7,
      max_tokens: requestData.max_tokens || 1024,
    },
  });
  return response;
}

// 智谱对话
// 注意：这里必须用原生 fetch 而不是 umi 的 request ——
// 实测浏览器发出的 Authorization 会被替换成登录态 JWT（裸 token、无 Bearer 前缀），
// umi-request 各实例上注册的拦截器都可能造成污染，fetch 可以彻底隔离，
// 请求头完全由本函数控制
export async function zhipuChat(requestData: AIChatRequest): Promise<AIChatResponse> {
  const config = aiConfig.zhipu;
  const url = `${config.baseUrl}/chat/completions`;

  // 诊断日志：确认页面实际发出的 Key（验证通过后可删除这行）
  console.log('[AI] 智谱请求 Authorization =', (config.headers as any).Authorization);

  const res = await fetch(url, {
    method: 'POST',
    headers: { ...config.headers },
    body: JSON.stringify({
      model: requestData.model,
      messages: requestData.messages,
      temperature: requestData.temperature || 0.7,
      max_tokens: requestData.max_tokens || 1024,
    }),
  });

  // 无论 2xx 与否都尝试解出 JSON 体（智谱 401 也返回 JSON），交给 aiChat 统一识别 error 字段
  try {
    return (await res.json()) as AIChatResponse;
  } catch (e) {
    throw new Error(`智谱接口响应异常：HTTP ${res.status}`);
  }
}

// 统一的 AI 对话接口
//
// modelId 为「模型标识」，支持两种写法：
//   1. 数据源名：zhipu / qwen / gpt / claude / wenxin / deepseek
//   2. 具体模型名：glm-4-flash、qwen-max、deepseek-chat ...
// 可选通过 options.model 显式指定真正传给接口的模型名，
// 通过 options.apiKey / options.baseUrl 覆盖默认配置（配合「模型管理」里填的值）。
export interface AIChatOptions {
  /** 真正传给大模型接口的模型名，如 glm-4-flash */
  model?: string;
  /** 覆盖默认 API Key */
  apiKey?: string;
  /** 覆盖默认 API 地址 */
  baseUrl?: string;
}

/** 数据源 -> 调用函数 */
const sourceMap: Record<string, (requestData: AIChatRequest) => Promise<AIChatResponse>> = {
  qwen: qwenChat,
  gpt: gptChat,
  claude: claudeChat,
  wenxin: wenxinChat,
  deepseek: deepseekChat,
  zhipu: zhipuChat,
};

/** 具体模型名 -> 数据源（用于只传模型名时的兜底推断） */
const modelNameSourceMap: [RegExp, string][] = [
  [/^glm/i, 'zhipu'],
  [/^qwen/i, 'qwen'],
  [/^(gpt|o\d)/i, 'gpt'],
  [/^claude/i, 'claude'],
  [/^(ernie|wenxin)/i, 'wenxin'],
  [/^deepseek/i, 'deepseek'],
];

/** 解析出数据源标识 */
function resolveSource(modelId: string, modelName?: string): string | undefined {
  const key = (modelId || '').trim().toLowerCase();
  if (sourceMap[key]) return key;

  // 未命中数据源名，尝试用模型名推断
  const name = (modelName || modelId || '').trim();
  const hit = modelNameSourceMap.find(([re]) => re.test(name));
  return hit ? hit[1] : undefined;
}

export async function aiChat(
  modelId: string,
  messages: { role: 'user' | 'assistant'; content: string }[],
  options: AIChatOptions = {},
): Promise<string> {
  const source = resolveSource(modelId, options.model);
  if (!source) {
    throw new Error(`不支持的模型: ${modelId}`);
  }

  const chatFunction = sourceMap[source];
  // 真正传给接口的模型名：优先 options.model，其次把 modelId 当模型名（空则回退到数据源默认）
  const requestModel = (options.model || modelId).trim() || undefined;

  // 使用页面「模型管理」里填写的 Key / 地址覆盖服务内置配置
  if (options.apiKey || options.baseUrl) {
    const conf = (aiConfig as any)[source];
    if (conf) {
      if (options.apiKey) {
        conf.headers = { ...conf.headers, Authorization: `Bearer ${options.apiKey}` };
      }
      if (options.baseUrl) {
        conf.baseUrl = options.baseUrl.replace(/\/+$/, '');
      }
    }
  }

  let response: any;
  try {
    response = await chatFunction({
      model: requestModel as string,
      messages,
      temperature: 0.7,
      max_tokens: 1024,
    });
  } catch (err: any) {
    // umi-request 对非 2xx 响应会抛 ResponseError，原始响应体在 err.data；
    // 智谱的鉴权失败（HTTP 401/403）就走这条路，把响应体解出来统一走下面的错误分支
    const body = err?.data ?? err?.response?.data;
    if (body && typeof body === 'object') {
      response = body;
    } else {
      throw err;
    }
  }

  // umi-request 在 getResponse 模式下返回 { data, response }，这里做兼容
  const payload: any = response?.data ?? response;

  // 有些错误（如鉴权失败）HTTP 状态码仍是 200，但响应体里带 error 字段
  if (payload?.error) {
    const code = String(payload.error.code ?? '');
    const msg = payload.error.message || '未知错误';
    if (code === '401') {
      // 实测指纹：Key 为空 / 占位符 / 格式非法时，智谱返回 401「令牌已过期或验证不正确」
      throw new Error(
        `智谱鉴权失败（${msg}）：浏览器发出的 Key 为空或格式无效。` +
          `请确认 .env 里 REACT_APP_ZHIPU_API_KEY 已填入真实 Key，并重启 dev server（umi 只在启动时读取 .env）`,
      );
    }
    if (code === '1000') {
      // 实测指纹：Key 格式正确但不存在 / 已失效 / 被禁用时，返回 1000「身份验证失败」
      throw new Error(
        `智谱鉴权失败（${msg}）：该 Key 已失效或被禁用，请到智谱开放平台（open.bigmodel.cn）重新生成`,
      );
    }
    throw new Error(`模型接口返回错误（${code}）：${msg}`);
  }

  // 处理不同模型的响应格式
  let content = '';
  if (source === 'claude') {
    content = payload?.content?.[0]?.text || '';
  } else {
    content = payload?.choices?.[0]?.message?.content || '';
  }

  if (!content) {
    throw new Error('AI 模型返回空内容');
  }

  return content;
}
