import React from 'react';
import { Modal, Form, Input, DatePicker } from 'antd';
const ModalPage: React.FC<any> = (props: any) => {
  const { visible, onClose, onOk } = props;
  const [useForm] = Form.useForm();
  const onSave = () => {
    const params = {
      ...useForm.getFieldsValue(),
      debtId: props.debtId,
    };
    console.log(params);
    onOk(params);
  };
  return (
    <Modal open={visible} width={500} title="还款" onCancel={onClose} onOk={onSave}>
      <Form form={useForm}>
        <Form.Item label="name" name="name">
          <Input />
        </Form.Item>
        <Form.Item label="amount" name="amount">
          <Input />
        </Form.Item>
        <Form.Item label="createTime" name="createTime">
          <DatePicker />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ModalPage;
