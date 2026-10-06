import React from 'react';
import { Modal, Form, Input, DatePicker, Select } from 'antd';

const FormItem = Form.Item;
export type modalType = {
  isShowed: boolean;
  onHandleHide: () => void;
};
const Compoment: React.FC = (props: any) => {
  // const [value, setParents] = useState()
  const dateList = [
    {
      value: '15558134905',
      label: <span>15558134905</span>,
    },
    {
      value: '13110492162',
      label: <span>13110492162</span>,
    },
  ];
  const toWhereList = [
    {
      value: '中国建设银行',
      label: <span>中国建设银行</span>,
    },
    {
      value: '浙江农商银行',
      label: <span>浙江农商银行</span>,
    },
    {
      value: '支付宝',
      label: <span>支付宝</span>,
    },
  ];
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
  const onValuesChange = (val: any) => {
    console.log(val);
  };
  return (
    <Modal title="详情" visible={isShowed} onOk={sendOkInfo} onCancel={hide}>
      <Form form={form} onValuesChange={onValuesChange} initialValues={info}>
        <FormItem label="名称" name="name">
          <Input></Input>
        </FormItem>
        <FormItem label="金额" name="money">
          <Input></Input>
        </FormItem>
        <FormItem label="时间" name="date">
          <DatePicker format="YYYY-MM-DD" />
        </FormItem>
        <FormItem label="账号" name="acount">
          <Select options={dateList} />
        </FormItem>
        <FormItem label="去向" name="toWhere">
          <Select options={toWhereList} />
        </FormItem>
      </Form>
    </Modal>
  );
};

export default Compoment;
