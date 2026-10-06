import React from 'react';
import { Modal, Input, Form } from 'antd';
import { guid } from '@/utils/utils';

export type ExpressProps = {
  isShow: boolean;
  id: string;
  onHandleHide: () => void;
  setParent: (item: any) => void;
  info: { invoiceAmount: string; id: number; invoiceNo: '' };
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
        invoiceAmount: values.invoiceAmount,
        invoiceNo: values.invoiceNo,
        id: guid(),
      };
      setParents(obj);
    } else {
      const editValues = form.getFieldsValue();
      const obj: any = {
        invoiceAmount: editValues.invoiceAmount,
        invoiceNo: editValues.invoiceNo,
        id: info.id,
      };
      setParents(obj);
    }
  };

  return (
    <Modal title="发票信息" visible={isShow} onOk={sendOkInfo} onCancel={hide}>
      <Form
        style={{ marginTop: 8 }}
        form={form}
        name="basic"
        initialValues={info}
        onValuesChange={onValuesChange}
      >
        <FormItem
          label="发票金额:"
          name="invoiceAmount"
          className="mt"
          rules={[{ required: true, message: '请输入发票金额' }]}
        >
          <Input type="number" placeholder="发票金额" allowClear />
        </FormItem>
        <FormItem
          label="发票号码:"
          name="invoiceNo"
          className="mt"
          rules={[{ required: true, message: '请输入发票号码' }]}
        >
          <Input placeholder="发票号码" allowClear />
        </FormItem>
      </Form>
    </Modal>
  );
};
export default EditModal;
