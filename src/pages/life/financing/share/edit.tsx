import React, { useState, useEffect } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Button, Form, Input, message, Select } from 'antd';
import { history } from 'umi';
import ReactQuill from 'react-quill';
import { stockType, ownedType } from './components/data.d';
import 'react-quill/dist/quill.snow.css'; // 引入样式文件
import { stockDetail, addStock, editStock } from '@/services/finance';

const Page: React.FC = (props: any) => {
  const FormItem = Form.Item;
  const [detail, setDetail] = useState('');
  const { location } = props;
  const [info] = useState<any>({
    name: '',
    remark: '',
    detail: '',
  });
  const [useForm] = Form.useForm();
  const getDetail = async () => {
    stockDetail({ id: location.query.id }).then((res: any) => {
      setDetail(res.data.other);
      useForm.setFieldsValue({
        name: res.data.name,
        content: res.data.other,
        position: res.data.position,
        cost: res.data.cost,
        target_position: res.data.target_position,
        target_cost: res.data.target_cost,
        type: res.data.type,
        supporting: res.data.supporting,
      });
    });
  };
  const onSave = async () => {
    const param = { ...useForm.getFieldsValue(), other: detail };
    if (location.query.id) {
      param.id = location.query.id;
      await editStock(param).then(() => {
        message.success('edit success');
        console.log('success');
      });
    } else {
      await addStock(param).then(() => {
        message.success('add success');
        console.log('success');
      });
    }
    history.goBack();
  };
  const handleChange = (value: any) => {
    setDetail(value);
  };
  useEffect(() => {
    if (location.query.id) getDetail();
  }, []); // eslint-disable-line
  return (
    <PageContainer
      footer={[
        <Button key="1" onClick={() => history.goBack()}>
          返回
        </Button>,
        <Button key="2" onClick={() => onSave()}>
          保存
        </Button>,
      ]}
    >
      <Form form={useForm} initialValues={info}>
        <FormItem label="name" name="name">
          <Input />
        </FormItem>
        <FormItem label="type" name="type">
          <Select options={stockType} />
        </FormItem>
        <FormItem label="owned" name="owned">
          <Select options={ownedType}></Select>
        </FormItem>
        <FormItem label="position" name="position">
          <Input />
        </FormItem>
        <FormItem label="cost" name="cost">
          <Input />
        </FormItem>
        <FormItem label="target_position" name="target_position">
          <Input />
        </FormItem>
        <FormItem label="target_cost" name="target_cost">
          <Input />
        </FormItem>
        <FormItem label="supporting" name="supporting">
          <Input />
        </FormItem>
      </Form>
      <div className="flex">
        {/* {ReactHtmlParser(detail)} */}
        <ReactQuill value={detail} onChange={handleChange} />
        <div />
      </div>
    </PageContainer>
  );
};

export default Page;
