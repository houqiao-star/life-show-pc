import React, { useState, useEffect } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Button, Form, Input, message } from 'antd';
import { history } from 'umi';
// import QuillEditor, { QuillToolbar } from 'react-native-cn-quill';
import ReactQuill from 'react-quill';
// import ReactHtmlParser from 'react-html-parser';
import 'react-quill/dist/quill.snow.css'; // 引入样式文件
import { slimmingAdd, slimmingEdit, slimmingDetail } from '@/services/keep/slimming';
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
    slimmingDetail({ id: location.query.id }).then((res: any) => {
      setDetail(res.data.content);
      useForm.setFieldsValue({
        name: res.data.name,
        content: res.data.content,
        beginDate: res.data.beginDate,
        endDate: res.data.endDate,
        weight: res.data.weight,
        info: res.data.info,
        weekend: res.data.weekend,
      });
    });
  };
  const onSave = async () => {
    const param = { ...useForm.getFieldsValue(), content: detail };
    if (location.query.id) {
      param.id = location.query.id;
      await slimmingEdit(param).then(() => {
        message.success('edit success');
        console.log('success');
      });
    } else {
      await slimmingAdd(param).then(() => {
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
        <FormItem label="info" name="info">
          <Input />
        </FormItem>
        <FormItem label="beginDate" name="beginDate">
          <Input />
        </FormItem>
        <FormItem label="endDate" name="endDate">
          <Input />
        </FormItem>
        <FormItem label="weight" name="weight">
          <Input />
        </FormItem>
        <FormItem label="weekend" name="weekend">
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
