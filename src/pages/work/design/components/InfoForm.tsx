import { Button, Card, Input, Form, message } from 'antd';

import React from 'react';
import { history } from 'umi';
import type { AttachmentFileType, DataInfoType, handleDesignParamsType } from '../data.d';
import type { FC } from 'react';
import UploadPicList from '@/components/UploadPicList';
import UploadFileList from '@/components/UploadFileList';
import SignModal from '@/components/SignModal/SignModal';
import ExtraTool from './ExtraTool';
import { handleDesign } from '@/services/work';

const FormItem = Form.Item;
const { TextArea } = Input;
type InfoFormProps = {
  info: DataInfoType;
};

let signImage = '';
const InfoForm: FC<InfoFormProps> = (props) => {
  const { info } = props;
  const [form] = Form.useForm();
  const [memoStr, setMemoStr] = React.useState(info.memo);
  const [submitting, setSubmitting] = React.useState(false);
  const [rejectBtnLoading, setRejectBtnLoading] = React.useState(false);
  const [isSign, setIsSign] = React.useState(false);
  const submitFormLayout = {
    labelCol: { span: 3 },
    wrapperCol: { span: 21 },
  };
  const showSingModal = () => {
    setIsSign(true);
  };
  const onFinish = () => {
    const values = form.getFieldsValue();
    const { memo, designDescription, designFiles, designPics, storePics } = values;
    const params: handleDesignParamsType = {
      memo,
      designDescription,
      signImage,
      decorationApplyId: info.id,
      designFiles: designFiles.map((item: AttachmentFileType) => {
        return { fileName: item.name || '', fileUrl: item.url || '' };
      }),
      designImages: designPics.map((item: AttachmentFileType) => item.url || ''),
      storeOriginalImages: storePics.map((item: AttachmentFileType) => item.url || ''),
      isPass: true,
    };
    setSubmitting(true);
    const hide = message.loading('正在处理');
    handleDesign(params)
      .then(() => {
        setSubmitting(false);
        hide();
        // 重置signImage地址
        signImage = '';
        message.success('处理成功');
        history.goBack();
      })
      .catch(() => {
        hide();
        setSubmitting(false);
      });
  };
  const rejectDesign = () => {
    if (!memoStr) {
      message.warn('请输入备注信息');
      return;
    }
    setRejectBtnLoading(true);
    const hide = message.loading('正在处理');
    const params: handleDesignParamsType = {
      decorationApplyId: info.id,
      isPass: false,
      signImage,
      memo: memoStr,
    };
    handleDesign(params)
      .then(() => {
        setRejectBtnLoading(false);
        hide();
        message.success('处理成功');
        // 重置signImage地址
        signImage = '';
        history.goBack();
      })
      .catch(() => {
        hide();
        setRejectBtnLoading(false);
      });
  };
  const onValuesChange = (changedValues: Record<string, any>) => {
    // 修改memo值的时候
    if (changedValues && changedValues.hasOwnProperty('memo')) {
      setMemoStr(changedValues.memo);
    }
  };
  return (
    <Card style={{ marginTop: '10px' }} extra={<ExtraTool />} title="装修设计" bordered={false}>
      <SignModal
        onHandleOk={(url: string) => {
          setIsSign(false);
          signImage = url;
          onFinish();
        }}
        onHandleCancel={() => {
          setIsSign(false);
        }}
        isSign={isSign}
      />
      <Form
        {...submitFormLayout}
        className="mt"
        style={{ maxWidth: '1200px' }}
        form={form}
        labelCol={{ flex: '0 0 140px' }}
        name="basic"
        initialValues={info}
        onFinish={showSingModal}
        onValuesChange={onValuesChange}
      >
        <FormItem label="装修设计描述" name="designDescription">
          <TextArea placeholder="请输入装修设计描述，最多500个字" maxLength={500} rows={4} />
        </FormItem>
        <FormItem
          label="门店原始图片"
          name="storePics"
          tooltip="上传门店原始图片,最多30张"
          rules={[{ type: 'array', required: true, message: '请上传图片' }]}
        >
          <UploadPicList fileList={info.storePics} />
        </FormItem>
        <FormItem
          label="设计文件(图片)"
          name="designPics"
          tooltip="请上传设计截图，最多30张，每张图片不能超过5M"
          rules={[{ type: 'array', required: true, message: '请上传图片' }]}
        >
          <UploadPicList fileList={info.designPics} />
        </FormItem>
        <FormItem
          label="相关文件(文档)"
          name="designFiles"
          tooltip="传文件最多10个，每个文件不能超过5M。文件过大时，建议在装修设计描述内输入百度网盘或其他形式的下载地址"
          rules={[{ type: 'array', required: true, message: '请上传文件' }]}
        >
          <UploadFileList fileList={info.designFiles} />
        </FormItem>
        <FormItem
          label="处理备注信息"
          name="memo"
          tooltip="处理完成可不填，驳回需填写驳回原因，最多300个字。"
        >
          <TextArea placeholder="请输入备注" maxLength={300} rows={4} />
        </FormItem>

        <FormItem
          wrapperCol={{ ...submitFormLayout.wrapperCol, offset: 3 }}
          style={{ marginTop: 32 }}
        >
          <Button type="primary" htmlType="submit" loading={submitting}>
            处理完成
          </Button>
          <Button onClick={rejectDesign} loading={rejectBtnLoading} style={{ marginLeft: 8 }}>
            驳回
          </Button>
        </FormItem>
      </Form>
    </Card>
  );
};

export default InfoForm;
