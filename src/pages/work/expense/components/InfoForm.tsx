import type { FC } from 'react';
import React from 'react';
import { Card, Form, Button, Input, Statistic, message } from 'antd';
import type { DataInfoType, AttachmentFileType, handleExpenseParamsType } from '../data.d';
import UploadPicList from '@/components/UploadPicList';
import UploadFileList from '@/components/UploadFileList';
import SignModal from '@/components/SignModal/SignModal';
import ExtraTool from './ExtraTool';
import { handleExpense } from '@/services/work';
import { history } from 'umi';

export type InfoFormProps = {
  info: DataInfoType;
};
const layout = {
  labelCol: { span: 3 },
  wrapperCol: { span: 21 },
};
let signImage = '';
const FormItem = Form.Item;
const InfoForm: FC<InfoFormProps> = (props) => {
  const { info } = props;
  const [form] = Form.useForm();
  const [submitting, setSubmitting] = React.useState(false);
  const [rejectBtnLoading, setRejectBtnLoading] = React.useState(false);
  const [memoStr, setMemoStr] = React.useState(info.reimburseText);
  const [isSign, setIsSign] = React.useState(false);

  const showSingModal = () => {
    setIsSign(true);
  };
  const onFinish = () => {
    const values = form.getFieldsValue();
    const { reimburseFiles, reimburseText, reimburseImages } = values;
    const param: handleExpenseParamsType = {
      decorationApplyId: info.id,
      isPass: true,
      memo: reimburseText,
      signImage,
      reimburseFiles: reimburseFiles.map((item: AttachmentFileType) => {
        return { fileName: item.name || '', fileUrl: item.url || '' };
      }),
      reimburseImages: reimburseImages.map((item: AttachmentFileType) => item.url || ''),
    };
    setSubmitting(true);
    const hide = message.loading('正在处理');
    handleExpense(param)
      .then(() => {
        hide();
        message.success('处理成功');
        signImage = '';
        setSubmitting(false);
        history.goBack();
      })
      .catch(() => {
        hide();
        setSubmitting(false);
      });
  };
  const onReject = () => {
    if (!memoStr) {
      message.warn('请输入备注信息');
      return;
    }
    const hide = message.loading('正在处理');
    setRejectBtnLoading(true);
    const param: handleExpenseParamsType = {
      decorationApplyId: info.id,
      isPass: false,
      signImage,
      memo: memoStr,
    };
    handleExpense(param)
      .then(() => {
        hide();
        message.success('处理成功');
        signImage = '';
        setRejectBtnLoading(false);
        history.goBack();
      })
      .catch(() => {
        hide();
        setRejectBtnLoading(false);
      });
  };
  const onValuesChange = (changedValues: Record<string, any>) => {
    if (changedValues && changedValues.hasOwnProperty('reimburseText')) {
      setMemoStr(changedValues.reimburseText);
    }
  };
  return (
    <Card title="报销材料" style={{ marginTop: '10px' }} extra={<ExtraTool />}>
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
        {...layout}
        initialValues={info}
        form={form}
        onFinish={showSingModal}
        onValuesChange={onValuesChange}
      >
        <FormItem label="预算审批金额">
          <Statistic value={info.budget} precision={2} prefix="￥" />
        </FormItem>
        <FormItem
          label="报销图片"
          tooltip="上传报销图片，最多30张"
          name="reimburseImages"
          rules={[{ type: 'array', required: true, message: '请上传图片' }]}
        >
          <UploadPicList fileList={info.reimburseImages} />
        </FormItem>
        <FormItem
          label="报销文档"
          tooltip="传文件最多10个，每个文件不能超过5M。文件过大时，建议在装修设计描述内输入百度网盘或其他形式的下载地址"
          name="reimburseFiles"
          rules={[{ type: 'array', required: true, message: '请上传文件' }]}
        >
          <UploadFileList fileList={info.reimburseFiles} />
        </FormItem>
        <FormItem
          label="备注信息"
          tooltip="备注(如处理完成可不填，最多300个字)"
          name="reimburseText"
        >
          <Input.TextArea placeholder="请输入备注" maxLength={300} rows={4} />
        </FormItem>
        <FormItem style={{ marginTop: 32 }} wrapperCol={{ ...layout.wrapperCol, offset: 3 }}>
          <Button type="primary" htmlType="submit" loading={submitting}>
            提交
          </Button>
          <Button onClick={onReject} style={{ marginLeft: 8 }} loading={rejectBtnLoading}>
            驳回
          </Button>
        </FormItem>
      </Form>
    </Card>
  );
};
export default InfoForm;
