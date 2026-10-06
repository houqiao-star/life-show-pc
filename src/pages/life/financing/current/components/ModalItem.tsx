import React, { FC } from 'react';
import { Modal, Form, Input, message } from 'antd';

interface ModalItemProps {
  visible: boolean;
  onCancel: () => void;
  onOk: (values: any) => void;
  title?: string;
  initialValues?: any;
}

// Modal组件
const ModalItem: FC<ModalItemProps> = ({
  visible,
  onCancel,
  onOk,
  title = '标题',
  initialValues,
}) => {
  const [form] = Form.useForm();

  // 提交表单
  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      onOk(values);
      form.resetFields();
    } catch (error) {
      message.error('请检查表单填写是否正确！');
    }
  };

  // 取消
  const handleCancel = () => {
    form.resetFields();
    onCancel();
  };

  return (
    <Modal title={title} open={visible} onOk={handleOk} onCancel={handleCancel} destroyOnClose>
      <Form form={form} layout="vertical" initialValues={initialValues}>
        <Form.Item name="name" label="名称" rules={[{ required: true, message: '请输入名称' }]}>
          <Input placeholder="请输入名称" />
        </Form.Item>
        <Form.Item
          name="level_num"
          label="金额"
          rules={[{ required: true, message: '请输入金额' }]}
        >
          <Input placeholder="请输入金额" />
        </Form.Item>
        <Form.Item name="description" label="描述">
          <Input.TextArea placeholder="请输入描述" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ModalItem;
