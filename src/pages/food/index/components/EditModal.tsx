import React from 'react';
import { Modal, Form, Input } from 'antd';

const FormItem = Form.Item;
export type modalType = {
  isShowed: boolean;
  onHandleHide: () => void;
};
const Compoment: React.FC = (props: any) => {
  // const [value, setParents] = useState()

  const { isShowed, info, onHandleHide, setParent } = props;
  const [form] = Form.useForm();
  const sendOkInfo = () => {
    const p = { ...form.getFieldsValue() };
    if (info.id) p.id = info.id;
    setParent(p);
    onHandleHide();
  };
  const hide = () => {
    onHandleHide();
  };
  const formItemLayout = {
    labelCol: { span: 6 },
    wrapperCol: { span: 18 },
  };
  return (
    <Modal title="详情" visible={isShowed} onOk={sendOkInfo} onCancel={hide}>
      <Form form={form} {...formItemLayout} initialValues={info} style={{ maxWidth: 600 }}>
        <FormItem label="名称" name="name">
          <Input style={{ width: '100%' }}></Input>
        </FormItem>
        <FormItem label="炒(时间)min" name="fry_cooked_time">
          <Input style={{ width: '100%' }}></Input>
        </FormItem>
        <FormItem label="煮(时间)min" name="boil_cooked_time">
          <Input></Input>
        </FormItem>
        <FormItem label="蒸(时间)min" name="steam_cooked_time">
          <Input></Input>
        </FormItem>
        <FormItem label="油炸(时间)min" name="fried_cooked_time">
          <Input></Input>
        </FormItem>
        <FormItem label="烤(时间)min" name="roast_cooked_time">
          <Input></Input>
        </FormItem>
        <FormItem label="高压锅(时间)min" name="pressure_cooked_time">
          <Input></Input>
        </FormItem>
        <FormItem label="备注" name="remark">
          <Input></Input>
        </FormItem>
      </Form>
    </Modal>
  );
};

export default Compoment;
