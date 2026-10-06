import React, { useState, useEffect } from 'react';
import { Modal, Form, Input, Switch, Select, Button, List, Popconfirm, Tag, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { AIModel } from '../mock';

const { TextArea } = Input;

export type ModelManagerProps = {
  visible: boolean;
  models: AIModel[];
  onClose: () => void;
  onSave: (model: AIModel) => void;
  onDelete: (id: string) => void;
};

const providerColors: Record<string, string> = {
  阿里云: 'purple',
  OpenAI: 'green',
  Anthropic: 'orange',
  百度: 'blue',
  DeepSeek: 'geekblue',
};

const ModelManager: React.FC<ModelManagerProps> = (props) => {
  const { visible, models, onClose, onSave, onDelete } = props;
  const [form] = Form.useForm();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    if (!visible) {
      setFormVisible(false);
      setEditingId(null);
      form.resetFields();
    }
  }, [visible, form]);

  const handleAdd = () => {
    setEditingId(null);
    form.resetFields();
    form.setFieldsValue({ enabled: true, color: '#615ced', icon: 'A' });
    setFormVisible(true);
  };

  const handleEdit = (model: AIModel) => {
    setEditingId(model.id);
    form.setFieldsValue(model);
    setFormVisible(true);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const modelData: AIModel = {
        ...values,
        id: editingId || `${values.name}-${Date.now()}`,
      };
      onSave(modelData);
      message.success(editingId ? '模型更新成功' : '模型添加成功');
      setFormVisible(false);
      setEditingId(null);
      form.resetFields();
    } catch (err) {
      // 校验失败
    }
  };

  const handleDelete = (id: string) => {
    onDelete(id);
    message.success('模型已删除');
  };

  return (
    <Modal
      title="模型管理"
      visible={visible}
      onCancel={onClose}
      width={680}
      footer={
        <Button type="primary" onClick={onClose}>
          完成
        </Button>
      }
    >
      <div style={{ marginBottom: 16 }}>
        <Button type="dashed" icon={<PlusOutlined />} onClick={handleAdd} block>
          添加新模型
        </Button>
      </div>

      <List
        dataSource={models}
        rowKey="id"
        renderItem={(item) => (
          <List.Item
            actions={[
              <Button
                key="edit"
                type="link"
                size="small"
                icon={<EditOutlined />}
                onClick={() => handleEdit(item)}
              >
                编辑
              </Button>,
              <Popconfirm
                key="delete"
                title="确定删除该模型？"
                onConfirm={() => handleDelete(item.id)}
              >
                <Button type="link" size="small" danger icon={<DeleteOutlined />}>
                  删除
                </Button>
              </Popconfirm>,
            ]}
          >
            <List.Item.Meta
              avatar={
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 8,
                    background: item.color,
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 18,
                    fontWeight: 600,
                  }}
                >
                  {item.icon}
                </div>
              }
              title={
                <span>
                  {item.name}{' '}
                  <Tag color={providerColors[item.provider] || 'default'}>{item.provider}</Tag>
                  {!item.enabled && <Tag color="red">已禁用</Tag>}
                </span>
              }
              description={item.description}
            />
          </List.Item>
        )}
      />

      <Modal
        title={editingId ? '编辑模型' : '添加模型'}
        visible={formVisible}
        onOk={handleSubmit}
        onCancel={() => setFormVisible(false)}
        width={520}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="模型名称"
            rules={[{ required: true, message: '请输入模型名称' }]}
          >
            <Input placeholder="如：通义千问-Max" />
          </Form.Item>
          <Form.Item
            name="provider"
            label="提供方"
            rules={[{ required: true, message: '请选择提供方' }]}
          >
            <Select
              placeholder="选择提供方"
              options={[
                { label: '阿里云', value: '阿里云' },
                { label: 'OpenAI', value: 'OpenAI' },
                { label: 'Anthropic', value: 'Anthropic' },
                { label: '百度', value: '百度' },
                { label: 'DeepSeek', value: 'DeepSeek' },
                { label: '自定义', value: '自定义' },
              ]}
            />
          </Form.Item>
          <Form.Item name="description" label="描述">
            <TextArea rows={2} placeholder="模型简要描述" />
          </Form.Item>
          <Form.Item
            name="apiBaseUrl"
            label="API 地址"
            rules={[{ required: true, message: '请输入 API 地址' }]}
          >
            <Input placeholder="https://api.example.com/v1" />
          </Form.Item>
          <Form.Item name="apiKey" label="API Key">
            <Input.Password placeholder="sk-..." autoComplete="new-password" />
          </Form.Item>
          <Form.Item name="icon" label="图标字母">
            <Input maxLength={1} style={{ width: 60 }} placeholder="如 Q" />
          </Form.Item>
          <Form.Item name="color" label="主题色">
            <Input style={{ width: 120 }} placeholder="#615ced" />
          </Form.Item>
          <Form.Item name="enabled" label="启用" valuePropName="checked">
            <Switch />
          </Form.Item>
        </Form>
      </Modal>
    </Modal>
  );
};

export default ModelManager;
