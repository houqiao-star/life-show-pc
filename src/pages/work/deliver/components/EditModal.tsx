import React from 'react';
import { Modal, Input, Form } from 'antd';
import { guid } from '@/utils/utils';
import { PlusCircleOutlined, MinusCircleOutlined } from '@ant-design/icons';

export type ExpressProps = {
  isShow: boolean;
  id: string;
  onHandleHide: () => void;
  setParent: (item: any) => void;
  info: { name: string; id: number; deliveryNo: ''; exprssArr: [] };
};

export type listType = {
  context: string;
  ftime: string;
  time: string;
};

const FormItem = Form.Item;
const EditModal: React.FC<ExpressProps> = (props) => {
  const { isShow, info, onHandleHide, setParent } = props;
  const [value, setParents] = React.useState([]);
  const [form] = Form.useForm();
  const hide = () => {
    onHandleHide();
  };
  const onFinish = () => {
    setParent(value);
    onHandleHide();
  };
  const isHasVal = () => {
    if (info.id) {
      const editValues = form.getFieldsValue();
      const obj: any = {
        name: editValues.name,
        exprssArr: editValues.exprssArr,
        id: info.id,
      };
      setParents(obj);
    }
  };
  const sendOkInfo = () => {
    form.submit();
    isHasVal();
  };
  const infos = {
    exprssArr: [''],
    name: '',
    id: '',
  };
  if (info.id) {
    infos.exprssArr = info.exprssArr;
    infos.name = info.name;
    infos.id = info.id.toString();
  } else {
    infos.exprssArr = [''];
  }
  const onValuesChange = () => {
    if (!info.id) {
      const values = form.getFieldsValue();
      const obj: any = {
        name: values.name,
        exprssArr: values.exprssArr,
        id: guid(),
      };
      setParents(obj);
    } else {
      isHasVal();
    }
  };

  return (
    <Modal title="物流信息" visible={isShow} onOk={sendOkInfo} onCancel={hide}>
      <Form
        style={{ marginTop: 8 }}
        form={form}
        name="basic"
        onFinish={onFinish}
        initialValues={infos}
        onValuesChange={onValuesChange}
      >
        <FormItem
          label="物料名称:"
          name="name"
          className="mt"
          rules={[{ required: true, message: '请输入物料名称' }]}
        >
          <Input placeholder="物料名称" allowClear maxLength={30} />
        </FormItem>
        <Form.List name="exprssArr">
          {(fields, { add, remove }, { errors }) => (
            <div>
              {fields.map((field, index) => (
                <Form.Item label="物流单号" required={false} key={field.key}>
                  <Form.Item
                    {...field}
                    validateTrigger={['onChange', 'onBlur']}
                    rules={[
                      {
                        required: true,
                        whitespace: true,
                        message: '请输入快递单号',
                      },
                    ]}
                    noStyle
                  >
                    <Input placeholder="快递单号" style={{ width: '90%', marginRight: '10px' }} />
                  </Form.Item>
                  {index > 0 ? (
                    <MinusCircleOutlined
                      className="dynamic-delete-button"
                      onClick={() => remove(field.name)}
                    />
                  ) : (
                    <PlusCircleOutlined className="dynamic-delete-button" onClick={() => add()} />
                  )}
                </Form.Item>
              ))}
              <Form.Item>
                <Form.ErrorList errors={errors} />
              </Form.Item>
            </div>
          )}
        </Form.List>
      </Form>
    </Modal>
  );
};
export default EditModal;
