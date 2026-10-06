import React, { useState, useEffect } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Button, Form, Input, message } from 'antd';
import { history } from 'umi';
// import QuillEditor, { QuillToolbar } from 'react-native-cn-quill';
import ReactQuill from 'react-quill';
// import ReactHtmlParser from 'react-html-parser';
import 'react-quill/dist/quill.snow.css'; // 引入样式文件
import { studiesAdd, studiesEdit, studiesDetail } from '@/services/children/studies';

const Page: React.FC = (props: any) => {
  // const editor: any = React.createRef();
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
    studiesDetail({ id: location.query.id }).then((res: any) => {
      setDetail(res.data.detail);
      useForm.setFieldsValue({
        year: res.data.year,
        old: res.data.old,
        month: res.data.month,
        study: res.data.study,
        skill: res.data.skill,
      });
    });
  };
  const onSave = async () => {
    const param = { ...useForm.getFieldsValue(), detail };
    if (location.query.id) {
      param.id = location.query.id;
      await studiesEdit(param).then(() => {
        message.success('edit success');
        console.log('success');
      });
    } else {
      await studiesAdd(param).then(() => {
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
        <FormItem label="year" name="year">
          <Input></Input>
        </FormItem>
        <FormItem label="old" name="old">
          <Input></Input>
        </FormItem>
        <FormItem label="month" name="month">
          <Input></Input>
        </FormItem>
        <FormItem label="study" name="study">
          <Input></Input>
        </FormItem>
        <FormItem label="skill" name="skill">
          <Input></Input>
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
