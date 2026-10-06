import React, { useState, useEffect } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Button, Form, Input, message, Select } from 'antd';
import { history } from 'umi';
import ReactQuill from 'react-quill';
import { areaTypeList } from './data.d';
import 'react-quill/dist/quill.snow.css'; // 引入样式文件
import { homeAdd, homeEdit, homeDetail } from '@/services/keep/home';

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
    homeDetail({ id: location.query.id }).then((res: any) => {
      setDetail(res.data.other);
      useForm.setFieldsValue({
        name: res.data.name,
        content: res.data.other,
        area: res.data.area,
        price: res.data.price,
        school: res.data.school,
        metrol: res.data.metrol,
        commute: res.data.commute,
        supporting: res.data.supporting,
      });
    });
  };
  const onSave = async () => {
    const param = { ...useForm.getFieldsValue(), other: detail };
    if (location.query.id) {
      param.id = location.query.id;
      await homeEdit(param).then(() => {
        message.success('edit success');
        console.log('success');
      });
    } else {
      await homeAdd(param).then(() => {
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
        <FormItem label="area" name="area">
          <Select options={areaTypeList} />
        </FormItem>
        <FormItem label="price" name="price">
          <Input />
        </FormItem>
        <FormItem label="school" name="school">
          <Input />
        </FormItem>
        <FormItem label="metro" name="metrol">
          <Input />
        </FormItem>
        <FormItem label="commute" name="commute">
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
