import React from 'react';
import { Modal, Input, Form } from 'antd';
import { guid } from '@/utils/utils';

export type ExpressProps = {
  isShow: boolean;
  id: string;
  onHandleHide: () => void;
  setParent: (item: any) => void;
  info: { name: string; id: number; deliveryNo: '' };
};

export type listType = {
  context: string;
  ftime: string;
  time: string;
};

const FormItem = Form.Item;
const EditModal: React.FC<ExpressProps> = (props) => {
  const { isShow, info, onHandleHide, setParent } = props;
  const [value, setParents] = React.useState();
  const [form] = Form.useForm();
  const hide = () => {
    onHandleHide();
  };
  const sendOkInfo = () => {
    setParent(value);
    onHandleHide();
  };

  const onValuesChange = () => {
    if (!info.id) {
      const values = form.getFieldsValue();
      const obj: any = {
        name: values.name,
        deliveryNo: values.deliveryNo,
        id: guid(),
      };
      setParents(obj);
    } else {
      const editValues = form.getFieldsValue();
      const obj: any = {
        name: editValues.name,
        deliveryNo: editValues.deliveryNo,
        id: info.id,
      };
      setParents(obj);
    }
  };

  return (
    <Modal title="快递信息" visible={isShow} onOk={sendOkInfo} onCancel={hide}>
      <Form
        style={{ marginTop: 8 }}
        form={form}
        name="basic"
        initialValues={info}
        onValuesChange={onValuesChange}
      >
        <FormItem
          label="发票名称:"
          name="name"
          className="mt"
          rules={[{ required: true, message: '请输入发票名称' }]}
        >
          <Input placeholder="发票名称" allowClear />
        </FormItem>
        <FormItem
          label="快递单号:"
          name="deliveryNo"
          className="mt"
          rules={[{ required: true, message: '请输入快递单号' }]}
        >
          <Input placeholder="快递单号" allowClear />
        </FormItem>
      </Form>
    </Modal>
  );
};
export default EditModal;
