import React, { useState, useEffect } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Button, Form, Input, message } from 'antd';
import { history } from 'umi';
// import QuillEditor, { QuillToolbar } from 'react-native-cn-quill';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css'; // 引入样式文件
import { addWebfrond, editWebfrond, getWebFrondDetail } from '@/services/knowlege';

const Page: React.FC = (props: any) => {
  // const editor: any = React.createRef();
  const FormItem = Form.Item;
  const [content, setContent] = useState('');
  const { location } = props;
  const [info] = useState<any>({
    title: '',
    desc: '',
    detail: '',
  });
  const [useForm] = Form.useForm();
  const getDetail = async () => {
    getWebFrondDetail({ id: location.query.id }).then((res) => {
      setContent(res.data.detail);
      useForm.setFieldsValue({
        title: res.data.name,
        desc: res.data.descd,
      });
    });
  };
  const onSave = async () => {
    const param = { ...useForm.getFieldsValue(), detail: content };
    if (location.query.id) {
      param.id = location.query.id;
      await editWebfrond(param).then(() => {
        message.success('edit success');
        console.log('success');
      });
    } else {
      await addWebfrond(param).then(() => {
        message.success('add success');
        console.log('success');
      });
    }
    history.goBack();
  };
  const handleChange = (value: any) => {
    setContent(value);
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
      {info.title}
      <Form form={useForm} initialValues={info}>
        <FormItem label="name" name="title">
          <Input></Input>
        </FormItem>
        <FormItem label="desc" name="desc">
          <Input></Input>
        </FormItem>
      </Form>
      <ReactQuill value={content} onChange={handleChange} />
      {/* <QuillEditor
        initialHtml="<h1>Quill Editor for react-native</h1>">
      </QuillEditor>
      <QuillToolbar editor={editor} options="full" theme="light"></QuillToolbar> */}
    </PageContainer>
  );
};

export default Page;
