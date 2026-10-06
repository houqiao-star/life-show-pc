import React, { useState, useMemo } from 'react';
import { Input, Button, Dropdown, Avatar, message, Spin, Empty } from 'antd';
import { SendOutlined, SettingOutlined, RobotOutlined, UserOutlined } from '@ant-design/icons';
import KeepAliveWrapper from '@/components/KeepAliveWrapper';
import ModelManager from './components/ModelManager';
import { mockModels, quickPrompts } from './mock';
import type { AIModel, ChatMessage } from './mock';
import { aiChat } from '@/services/ai';
import styles from './index.less';

const AIHome: React.FC = () => {
  const [models, setModels] = useState<AIModel[]>(mockModels);
  const [currentModelId, setCurrentModelId] = useState<string>(mockModels[0].id);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [sending, setSending] = useState(false);
  const [managerVisible, setManagerVisible] = useState(false);

  const enabledModels = useMemo(() => models.filter((m) => m.enabled), [models]);
  const currentModel = useMemo(
    () => models.find((m) => m.id === currentModelId) || enabledModels[0],
    [models, currentModelId, enabledModels],
  );

  const handleSend = async () => {
    const text = inputValue.trim();
    if (!text) return;
    if (!currentModel) {
      message.warning('请先选择或启用一个模型');
      return;
    }

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text,
      createTime: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setSending(true);

    try {
      // 调用真实的 AI API
      const messagesForApi: { role: 'user' | 'assistant'; content: string }[] = [
        ...messages.map((msg) => ({
          role: msg.role,
          content: msg.content,
        })),
        { role: 'user' as const, content: text },
      ];

      const replyContent = await aiChat(currentModel.id, messagesForApi, {
        // 传真正要调用的模型名（如 glm-4-flash），而不是本地数据源 id
        model: currentModel.model,
        // 使用模型管理里配置的 Key / 地址
        apiKey: currentModel.apiKey,
        baseUrl: currentModel.apiBaseUrl,
      });

      const reply: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: replyContent,
        modelId: currentModel.id,
        createTime: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, reply]);
    } catch (error: any) {
      console.error('AI API 调用失败:', error);
      const detail = error?.message || '未知错误';
      message.error(detail);

      // 发送错误提示消息，把真实原因带给用户，方便定位
      const errorReply: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: `抱歉，调用 ${currentModel.name} 模型时出现错误：${detail}`,
        modelId: currentModel.id,
        createTime: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorReply]);
    } finally {
      setSending(false);
    }
  };

  const handleQuickPrompt = (prompt: string) => {
    setInputValue(prompt);
  };

  const handleSaveModel = (model: AIModel) => {
    setModels((prev) => {
      const idx = prev.findIndex((m) => m.id === model.id);
      if (idx > -1) {
        const next = [...prev];
        next[idx] = model;
        return next;
      }
      return [...prev, model];
    });
  };

  const handleDeleteModel = (id: string) => {
    setModels((prev) => prev.filter((m) => m.id !== id));
    if (currentModelId === id && enabledModels.length > 0) {
      setCurrentModelId(enabledModels[0].id);
    }
  };

  const modelMenuItems = enabledModels.map((m) => ({
    key: m.id,
    label: (
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span
          style={{
            display: 'inline-flex',
            width: 24,
            height: 24,
            borderRadius: 6,
            background: m.color,
            color: '#fff',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          {m.icon}
        </span>
        <span>{m.name}</span>
        <span style={{ color: '#999', fontSize: 12 }}>{m.provider}</span>
      </div>
    ),
    onClick: () => {
      setCurrentModelId(m.id);
    },
  }));

  const hasMessages = messages.length > 0;

  return (
    <div className={styles.container}>
      {/* 顶部栏 */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <RobotOutlined className={styles.headerIcon} />
          <span className={styles.headerTitle}>AI 模型中心</span>
        </div>
        <Button
          type="text"
          icon={<SettingOutlined />}
          onClick={() => setManagerVisible(true)}
          className={styles.settingBtn}
        >
          模型管理
        </Button>
      </div>

      {/* 主体 */}
      <div className={styles.body}>
        {!hasMessages ? (
          // 欢迎页
          <div className={styles.welcome}>
            <div className={styles.welcomeTitle}>你好，有什么可以帮你的？</div>
            <div className={styles.welcomeDesc}>选择模型，输入问题，开始你的 AI 对话之旅</div>

            {/* 快捷提示词 */}
            <div className={styles.quickGrid}>
              {quickPrompts.map((p) => (
                <div
                  key={p.title}
                  className={styles.quickCard}
                  onClick={() => handleQuickPrompt(p.title)}
                >
                  <span className={styles.quickIcon}>{p.icon}</span>
                  <div className={styles.quickText}>
                    <div className={styles.quickTitle}>{p.title}</div>
                    <div className={styles.quickDesc}>{p.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          // 对话区
          <div className={styles.chatList}>
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={msg.role === 'user' ? styles.msgUser : styles.msgAssistant}
              >
                <Avatar
                  size={36}
                  icon={msg.role === 'user' ? <UserOutlined /> : <RobotOutlined />}
                  style={{
                    background: msg.role === 'user' ? '#1677ff' : currentModel?.color || '#615ced',
                  }}
                />
                <div className={styles.msgContent}>
                  {msg.content.split('\n').map((line, i) => (
                    // eslint-disable-next-line react/no-array-index-key
                    <p key={`${msg.id}-${i}-${line.substring(0, 10)}`}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
            {sending && (
              <div className={styles.msgAssistant}>
                <Avatar size={36} icon={<RobotOutlined />} style={{ background: '#615ced' }} />
                <div className={styles.msgLoading}>
                  <Spin size="small" /> 正在思考...
                </div>
              </div>
            )}
          </div>
        )}

        {/* 底部输入区 */}
        <div className={styles.inputArea}>
          <Dropdown menu={{ items: modelMenuItems }} trigger={['click']}>
            <div className={styles.modelSelector}>
              {currentModel ? (
                <>
                  <span className={styles.modelIcon} style={{ background: currentModel.color }}>
                    {currentModel.icon}
                  </span>
                  <span className={styles.modelName}>{currentModel.name}</span>
                </>
              ) : (
                <Empty description="无可用模型" />
              )}
            </div>
          </Dropdown>
          <Input.TextArea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onPressEnter={(e) => {
              if (!e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="输入你的问题，Enter 发送，Shift+Enter 换行"
            autoSize={{ minRows: 1, maxRows: 4 }}
            className={styles.input}
          />
          <Button
            type="primary"
            shape="circle"
            size="large"
            icon={<SendOutlined />}
            onClick={handleSend}
            loading={sending}
            disabled={!inputValue.trim()}
            className={styles.sendBtn}
          />
        </div>
      </div>

      <ModelManager
        visible={managerVisible}
        models={models}
        onClose={() => setManagerVisible(false)}
        onSave={handleSaveModel}
        onDelete={handleDeleteModel}
      />
    </div>
  );
};

export default KeepAliveWrapper(AIHome);
