import React, { useState, useEffect } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Button, Form, Input, message, Select } from 'antd';
import { history } from 'umi';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css'; // 引入样式文件
import { addBanquet, editBanquet, detailBanquet } from '@/services/banquet/xiao_banquet';

const Page: React.FC = (props: any) => {
  const FormItem = Form.Item;
  const [steps, setStep] = useState('');
  const { location } = props;
  const [info] = useState<any>({
    name: '',
    materials: '',
    steps: '',
  });
  const typeList = [
    {
      value: 'cold_dish',
      label: 'cold_dish',
    },
    {
      value: 'fry_dish',
      label: 'fry_dish',
    },
    {
      value: 'stewed_dish',
      label: 'stewed_dish',
    },
  ];
  const [useForm] = Form.useForm();
  const getDetail = async () => {
    detailBanquet({ id: location.query.id }).then((res: any) => {
      setStep(res.data[0].steps);
      useForm.setFieldsValue({
        name: res.data[0].name,
        type: res.data[0].type,
        seasoning: res.data[0].seasoning,
        materials: res.data[0].materials,
        remark: res.data[0].remark,
      });
    });
  };
  const onSave = async () => {
    const param = { ...useForm.getFieldsValue(), steps };
    if (location.query.id) {
      param.id = location.query.id;
      await editBanquet(param).then(() => {
        message.success('edit success');
        console.log('success');
      });
    } else {
      await addBanquet(param).then(() => {
        message.success('add success');
        console.log('success');
      });
    }
    history.goBack();
  };
  const handleChange = (value: any) => {
    setStep(value);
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
          <Select options={typeList} />
        </FormItem>
        <FormItem label="materials" name="materials">
          <Input />
        </FormItem>
        <FormItem label="seasoning" name="seasoning">
          <Input />
        </FormItem>
        <FormItem label="remark" name="remark">
          <Input />
        </FormItem>
      </Form>
      <ReactQuill value={steps} onChange={handleChange} />
    </PageContainer>
  );
};

export default Page;
