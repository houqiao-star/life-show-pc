import { Button, Card, Form, Input, message, Modal } from 'antd';
import React from 'react';
import UploadFileList from '@/components/UploadFileList';
import SignModal from '@/components/SignModal/SignModal';
import type { AttachmentFileType } from '../../design/data';
import { connect, history } from 'umi';
import type { Dispatch } from 'umi';
import type { handleMaterialParamsType } from '@/pages/work/bill/data';
import type { ConnectStateType } from '@/pages/work/bill/data';
import { useModal } from '../hooks/useModal';
import ShipCompany from './ShipCompany';

const FormItem = Form.Item;
const { TextArea } = Input;
type BillFormProps = {
  dispatch: Dispatch;
  id: string;
  billText: string;
  billFiles: AttachmentFileType[];
  submitLoading: boolean;
  decorationCompanyId: string;
  distributorId: string;
};
const submitFormLayout = {
  labelCol: { span: 3 },
  wrapperCol: { span: 12 },
};
const BillForm: React.FC<BillFormProps> = (props) => {
  const { billFiles, dispatch, submitLoading, distributorId, decorationCompanyId } = props;
  let signImage = '';
  const [form] = Form.useForm();
  const [isSign, setIsSign] = React.useState(false);
  const [memoStr, setMemoStr] = React.useState('');

  const {
    isVisible,
    openModal,
    closeModal,
    data: deliveryCompanyId,
    setData: setDeliveryCompanyId,
  } = useModal(false, '');

  const handleChooseShipCompany = () => {
    if (deliveryCompanyId === '') {
      message.warn('请选择发货公司');
      return;
    }
    closeModal();
    setIsSign(true);
  };

  const onFinish = () => {
    const values = form.getFieldsValue();
    const { memo, billDescription, billFiles: files } = values;
    const params: handleMaterialParamsType = {
      memo,
      signImage,
      billDescription,
      deliveryCompanyId,
      decorationApplyId: props.id,
      billFiles: files.map((item: AttachmentFileType) => {
        return { fileName: item.name || '', fileUrl: item.url || '' };
      }),
      isPass: true,
    };
    dispatch({
      type: 'billDetail/submit',
      payload: params,
    }).then(() => {
      signImage = '';
      message.success('处理成功');
      history.goBack();
    });
  };
  const rejectMaterial = () => {
    if (!memoStr) {
      message.warn('请输入备注信息');
      return;
    }
    const params: handleMaterialParamsType = {
      decorationApplyId: props.id,
      isPass: false,
      signImage,
      memo: memoStr,
    };
    dispatch({
      type: 'billDetail/submit',
      payload: params,
    }).then(() => {
      signImage = '';
      message.success('处理成功');
      history.goBack();
    });
  };

  const onValuesChange = (changedValues: Record<string, any>) => {
    // 修改memo值的时候
    if (changedValues && changedValues.hasOwnProperty('memo')) {
      setMemoStr(changedValues.memo);
    }
  };

  return (
    <Card title={'物料清单'} bordered={false} style={{ marginTop: '10px' }}>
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
      <Modal
        title="选择发货公司"
        visible={isVisible}
        onCancel={closeModal}
        onOk={handleChooseShipCompany}
      >
        <ShipCompany
          decorationCompanyId={decorationCompanyId}
          distributorId={distributorId}
          deliveryCompanyId={deliveryCompanyId}
          setDeliveryCompanyId={setDeliveryCompanyId}
        />
      </Modal>

      <Form
        {...submitFormLayout}
        style={{ marginTop: 8 }}
        form={form}
        name="basic"
        initialValues={{
          billDescription: props.billText,
          billFiles,
        }}
        onFinish={openModal}
        onValuesChange={onValuesChange}
      >
        <FormItem label="物料清单描述" name="billDescription">
          <TextArea placeholder="请输入物料清单描述,最多500字" rows={4} maxLength={500} />
        </FormItem>
        <FormItem
          label="物料清单(文档)"
          name="billFiles"
          tooltip="传文件最多10个，每个文件不能超过5M。文件过大时，建议在装修设计描述内输入百度网盘或其他形式的下载地址"
          rules={[{ type: 'array', required: true, message: '请上传文件' }]}
        >
          <UploadFileList fileList={billFiles} />
        </FormItem>
        <FormItem label="处理备注信息" name="memo">
          <TextArea placeholder="请输入备注,最多300字" rows={4} maxLength={300} />
        </FormItem>
        <FormItem wrapperCol={{ offset: 3 }} style={{ marginTop: 32 }}>
          <Button type="primary" htmlType="submit" loading={submitLoading}>
            处理完成
          </Button>
          <Button onClick={rejectMaterial} style={{ marginLeft: 8 }} loading={submitLoading}>
            驳回
          </Button>
        </FormItem>
      </Form>
    </Card>
  );
};

export default connect(({ billDetail, loading }: ConnectStateType) => {
  return {
    id: billDetail.info.id,
    decorationCompanyId: billDetail.info.decorationCompanyId,
    distributorId: billDetail.info.distributorId,
    billText: billDetail.info.billText,
    billFiles: billDetail.billFiles,
    submitLoading: loading.effects['billDetail/submit'],
  };
})(BillForm);
