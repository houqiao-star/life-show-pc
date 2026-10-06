import React from 'react';
import { Modal, Form, Input, Button, Select } from 'antd';
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';

const Compoment: React.FC = (props: any) => {
  const { isShow, onHideEdit, onSetParent, info } = props;
  const [form] = Form.useForm();
  const typeList = [
    {
      value: 'breakfast',
      label: <span>breakfast</span>,
    },
    {
      value: 'lunch',
      label: <span>lunch</span>,
    },
    {
      value: 'dinner',
      label: <span>dinner</span>,
    },
  ];
  const sendOkInfo = () => {
    const p = { ...form.getFieldsValue() };
    if (info.id) p.id = info.id;
    onSetParent(p);
    onHideEdit();
  };
  const hide = () => {
    onHideEdit();
  };
  return (
    <Modal title="新增" visible={isShow} onOk={sendOkInfo} onCancel={hide}>
      <Form form={form} initialValues={info}>
        <Form.Item name="name" label="名称">
          <Input style={{ width: '80%' }}></Input>
        </Form.Item>
        <Form.Item name="detail" label="详情">
          <Input style={{ width: '80%' }}></Input>
        </Form.Item>
        <Form.Item name="desc" label="desc">
          <Input style={{ width: '80%' }}></Input>
        </Form.Item>
        <Form.Item name="type" label="类型">
          <Select style={{ width: '80%' }} options={typeList}></Select>
        </Form.Item>
        <Form.List name="materials">
          {(fields, { add, remove }) => (
            <>
              {fields.map((field) => (
                <Form.Item label="料" key={field.key}>
                  <Form.Item {...field} noStyle>
                    <Input style={{ width: '80%' }}></Input>
                  </Form.Item>
                  {fields.length > 1 ? (
                    <MinusCircleOutlined onClick={() => remove(field.name)}></MinusCircleOutlined>
                  ) : null}
                </Form.Item>
              ))}
              <Form.Item label="操作">
                <Button
                  type="dashed"
                  style={{ width: '80%' }}
                  onClick={() => add()}
                  icon={<PlusOutlined />}
                >
                  add
                </Button>
              </Form.Item>
              {/* <Form.Item>
                  <Form.ErrorList errors={errors} />
                </Form.Item> */}
            </>
          )}
        </Form.List>
        <Form.List name="step">
          {(fields, { add, remove }, { errors }) => (
            <>
              {fields.map((field) => (
                <Form.Item label="步骤">
                  <Form.Item {...field} noStyle>
                    <Input style={{ width: '80%' }}></Input>
                  </Form.Item>
                  {fields.length > 1 ? (
                    <MinusCircleOutlined onClick={() => remove(field.name)}></MinusCircleOutlined>
                  ) : null}
                </Form.Item>
              ))}
              <Form.Item label="操作">
                <Button
                  type="dashed"
                  onClick={() => add()}
                  style={{ width: '80%' }}
                  icon={<PlusOutlined />}
                >
                  add
                </Button>
              </Form.Item>
              <Form.Item>
                <Form.ErrorList errors={errors} />
              </Form.Item>
            </>
          )}
        </Form.List>
      </Form>
    </Modal>
  );
};

export default Compoment;
