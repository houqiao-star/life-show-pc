import React from 'react';
import { Modal, Form, Input, Select } from 'antd';

const originList = [
  {
    label: '招商银行App',
    value: '招商银行App',
  },
  {
    label: '支付宝',
    value: '支付宝',
  },
];
const typeList = [
  {
    label: '利率矩阵',
    value: '利率矩阵',
  },
  {
    label: '信用矩阵',
    value: '信用矩阵',
  },
  {
    label: '其他',
    value: '其他',
  },
];
const riskLevelList = [
  {
    label: 'R1低风险',
    value: 'R1低风险',
  },
  {
    label: 'R2中风险',
    value: 'R2中风险',
  },
  {
    label: 'R3中高风险',
    value: 'R3中高风险',
  },
];
const Components: React.FC = (props: any) => {
  const [form] = Form.useForm();
  const FormItem = Form.Item;
  const { setParent, info, isShow, onHide } = props;
  const onOk = () => {
    const p = { ...form.getFieldsValue() };
    if (info.id) p.id = info.id;
    setParent(p);
  };
  const hide = () => {
    onHide();
  };
  const formItemLayout = {
    labelCol: { span: 6 },
    wrapperCol: { span: 18 },
  };
  return (
    <Modal title="新增" visible={isShow} onCancel={hide} onOk={onOk}>
      <Form form={form} {...formItemLayout} initialValues={info}>
        <FormItem label="name" name="name">
          <Input style={{ width: '80%' }}></Input>
        </FormItem>
        <FormItem label="number" name="number">
          <Input style={{ width: '80%' }}></Input>
        </FormItem>
        <FormItem label="origin" name="origin">
          <Select options={originList} style={{ width: '80%' }}></Select>
        </FormItem>
        <FormItem label="type" name="type">
          <Select options={typeList} style={{ width: '80%' }}></Select>
        </FormItem>
        <FormItem label="riskLevel" name="riskLevel">
          <Select options={riskLevelList} style={{ width: '80%' }}></Select>
        </FormItem>
      </Form>
    </Modal>
  );
};

export default Components;
