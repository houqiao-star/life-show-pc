import React, { useState, useEffect } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Button, Form, Input, message } from 'antd';
import { history } from 'umi';
// import QuillEditor, { QuillToolbar } from 'react-native-cn-quill';
import ReactQuill from 'react-quill';
// import ReactHtmlParser from 'react-html-parser';
import 'react-quill/dist/quill.snow.css'; // 引入样式文件
import { debtAdd, debtEdit, debtDetail } from '@/services/keep/debt';
const Page: React.FC = (props: any) => {
  const [editorHeight, setEditorHeight] = useState('500px');
  const editorStyle = {
    height: editorHeight,
  };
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
    debtDetail({ id: location.query.id }).then((res: any) => {
      setDetail(res.data.content);
      useForm.setFieldsValue({
        name: res.data.name,
        amount: res.data.amount,
        createTime: res.data.createTime,
        endTime: res.data.endTime,
        remain_amount: res.data.remain_amount,
        desc: res.data.desc,
      });
    });
  };
  const onSave = async () => {
    const param = { ...useForm.getFieldsValue(), content: detail };
    if (location.query.id) {
      param.id = location.query.id;
      await debtEdit(param).then(() => {
        message.success('edit success');
        console.log('success');
      });
    } else {
      await debtAdd(param).then(() => {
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
        <FormItem label="amount" name="amount">
          <Input />
        </FormItem>
        <FormItem label="remain_amount" name="remain_amount">
          <Input />
        </FormItem>
        <FormItem label="createTime" name="createTime">
          <Input />
        </FormItem>
        <FormItem label="endTime" name="endTime">
          <Input />
        </FormItem>
        <FormItem label="desc" name="desc">
          <Input.TextArea allowClear showCount />
        </FormItem>
      </Form>
      <div className="flex">
        {/* {ReactHtmlParser(detail)} */}
        <ReactQuill style={editorStyle} value={detail} onChange={handleChange} />
        <div />
      </div>
    </PageContainer>
  );
};

export default Page;
