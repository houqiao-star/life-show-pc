import { Button, Card, Input, Form, message, Modal } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import React from 'react';
import { history } from 'umi';
import type { FC } from 'react';
import UploadPicList from '@/components/UploadPicList';
import UploadFileList from '@/components/UploadFileList';
import SignModal from '@/components/SignModal/SignModal';
import { handleInvoice } from '@/services/work';
import EditModal from './EditModal';
import EditDelyModal from './EditDelyModal';
import ExtraTool from './ExtraTool';
// import { guid } from '@/utils/utils';
import type { DataType, AttachmentFileType, deliveries } from '../data.d';
import styles from '@/assets/less/pages/work/design.less';

const FormItem = Form.Item;
const { TextArea } = Input;
type InfoFormProps = {
  info: DataType;
};

let signImage = '';
let dealType = 'pass';
const InfoForm: FC<InfoFormProps> = (props) => {
  const { info } = props;
  const [form] = Form.useForm();
  const [submitting, setSubmitting] = React.useState(false);
  // 发票金额 发票号码设置
  const [invoiceDTOList, setInvoiceDTOList] = React.useState(info.invoices); // 发票的金额列表
  const [isShow, setIsShow] = React.useState(false); // 发票金额对应弹窗展示
  const [editInfo, setinvoiceDTO] = React.useState(''); // 发票金额单个添加、编辑
  // 发票快递信息
  const [invoiceDeliveryDTOList, setInvoiceDeliveryDTOList] = React.useState(info.deliveriesIn); // 发票快递列表
  const [isDelyShow, setDelyIsShow] = React.useState(false); // 发票快递对应弹窗展示
  const [editDelyInfo, setDelyinvoiceDTO] = React.useState(''); // 发票快递单个添加、编辑

  const [rejectBtnLoading] = React.useState(false);
  const [isSign, setIsSign] = React.useState(false);
  const submitFormLayout = {
    labelCol: { span: 3 },
    wrapperCol: { span: 21 },
  };
  const onFinish = () => {
    dealType = 'pass';
    const values = form.getFieldsValue();
    const { memo, designDescription, invoiceImages, invoiceFiles } = values;
    if (!signImage) {
      setIsSign(true);
      return;
    }
    const params: handleDesignParamsType = {
      memo,
      designDescription,
      signImage,
      decorationApplyId: info.id,
      isPass: true,
      invoiceImages: invoiceImages.map((item: AttachmentFileType) => {
        return item.url || '';
      }),
      invoiceFiles: invoiceFiles.map((item: AttachmentFileType) => {
        return { fileName: item.name || '', fileUrl: item.url || '' };
      }),
      invoiceDTOList: invoiceDTOList.map((item: deliveries) => {
        return {
          invoiceAmount: item.invoiceAmount,
          invoiceNo: item.invoiceNo,
        };
      }),
      invoiceDeliveryDTOList: invoiceDeliveryDTOList.map((item: deliveries) => {
        return {
          name: item.name || '',
          deliveryNo: item.deliveryNo || '',
        };
      }),
    };
    console.log(params);
    setSubmitting(true);
    const hide = message.loading('正在处理');
    handleInvoice(params)
      .then(() => {
        setSubmitting(false);
        hide();
        // 重置signImage地址
        signImage = '';
        message.success('处理成功');
        history.goBack();
        setIsSign(false);
      })
      .catch(() => {
        hide();
        setIsSign(false);
        setSubmitting(false);
      });
  };
  const rejectDesign = () => {
    const values = form.getFieldsValue();
    const { memo } = values;
    const params: handleDesignParamsType = {
      memo,
      isPass: false,
      decorationApplyId: info.id,
    };
    setSubmitting(true);
    const hide = message.loading('正在处理');
    handleInvoice(params)
      .then(() => {
        setSubmitting(false);
        hide();
        // 重置signImage地址
        signImage = '';
        message.success('处理成功');
        history.goBack();
        setIsSign(false);
      })
      .catch(() => {
        hide();
        setIsSign(false);
        setSubmitting(false);
      });
  };
  // 编辑一个发票信息
  const handleClickEdit = (item: any) => {
    setIsShow(true);
    setinvoiceDTO(item);
  };
  // 编辑一个发票快递信息
  const handleDelyClickEdit = (item: any) => {
    setDelyIsShow(true);
    setDelyinvoiceDTO(item);
  };
  const onValueChange = () => {};
  // 添加发票
  const addInfo = () => {
    setIsShow(true);
    setinvoiceDTO('');
  };
  // 添加发票快递
  const addInfoDely = () => {
    setDelyIsShow(true);
    setDelyinvoiceDTO('');
  };
  // 删除发票
  const handleClick = (name: deliveries) => {
    const obj = invoiceDTOList.filter((s) => s.id !== name.id);
    setInvoiceDTOList(obj);
  };
  // 二次确认删除发票
  const showDeleteConfirm = (item: any) => {
    Modal.confirm({
      title: '确认删除此发票信息吗?',
      content: '',
      okText: '是',
      okType: 'danger',
      cancelText: '否',
      onOk: () => {
        handleClick(item);
      },
    });
  };
  // 删除发票快递
  const handleDelyClick = (name: deliveries) => {
    const obj = invoiceDeliveryDTOList.filter((s) => s.id !== name.id);
    setInvoiceDeliveryDTOList(obj);
  };
  //  二次确认发票快递弹窗
  const showDeleteDleyConfirm = (item: any) => {
    Modal.confirm({
      title: '确认删除此发票快递信息吗?',
      content: '',
      okText: '是',
      okType: 'danger',
      cancelText: '否',
      onOk: () => {
        handleDelyClick(item);
      },
    });
  };
  const reciveInfo = (value: any) => {
    const obj: any = invoiceDTOList.find((s) => s.id === value.id);
    if (obj === undefined) {
      setInvoiceDTOList([...invoiceDTOList, value]);
    } else {
      obj.invoiceAmount = value.invoiceAmount;
      obj.invoiceNo = value.invoiceNo;
      obj.id = value.id;
    }
  };
  const reciveDelyInfo = (value: any) => {
    const obj: any = invoiceDeliveryDTOList.find((s) => s.id === value.id);
    if (obj === undefined) {
      setInvoiceDeliveryDTOList([...invoiceDeliveryDTOList, value]);
    } else {
      obj.name = value.name;
      obj.deliveryNo = value.deliveryNo;
      obj.id = value.id;
    }
  };
  return (
    <Card
      style={{ marginTop: '10px' }}
      title="开具发票"
      bordered={false}
      extra={<ExtraTool info={info} />}
    >
      {/* 发票金额，号码弹窗 */}
      {isShow ? (
        <EditModal
          info={editInfo}
          setParent={reciveInfo}
          isShow={isShow}
          onHandleHide={() => setIsShow(false)}
        />
      ) : null}
      {/* 发票快递弹窗 */}
      {isDelyShow ? (
        <EditDelyModal
          info={editDelyInfo}
          setParent={reciveDelyInfo}
          isShow={isDelyShow}
          onHandleHide={() => setDelyIsShow(false)}
        />
      ) : null}
      <SignModal
        onHandleOk={(url: string) => {
          setIsSign(false);
          signImage = url;
          if (dealType === 'pass') {
            onFinish();
          } else {
            rejectDesign();
          }
        }}
        onHandleCancel={() => {
          setIsSign(false);
        }}
        isSign={isSign}
      />
      <Form
        className="mt"
        style={{ maxWidth: '1200px' }}
        form={form}
        name="basic"
        initialValues={info}
        onFinish={onFinish}
        onValuesChange={onValueChange}
        {...submitFormLayout}
      >
        <FormItem
          label="发票图片"
          name="invoiceImages"
          tooltip="上传发票图片，最多30张"
          rules={[{ type: 'array', required: true, message: '请上传图片' }]}
        >
          <UploadPicList fileList={info.invoiceImages} />
        </FormItem>
        <FormItem
          label="发票文档"
          name="invoiceFiles"
          tooltip="传文件最多10个，每个文件不能超过5M。文件过大时，建议在开具发票详情描述内输入百度网盘或其他形式的下载地址"
          rules={[{ type: 'array', required: true, message: '请上传文件' }]}
        >
          <UploadFileList fileList={info.invoiceFiles} />
        </FormItem>
        <FormItem label="发票信息">
          <div className="mb mt">
            {invoiceDTOList.map((item: any) => {
              return (
                <div className={styles.expressWrap} key={item.id}>
                  <div>发票金额：{item.invoiceAmount}</div>
                  <div>发票号码：{item.invoiceNo}</div>
                  <span
                    className=" mb"
                    style={{ color: '#1890ff', cursor: 'pointer' }}
                    onClick={() => handleClickEdit(item)}
                  >
                    编辑
                  </span>
                  <span
                    className="ml mr"
                    style={{ color: '#1890ff', cursor: 'pointer' }}
                    onClick={() => showDeleteConfirm(item)}
                  >
                    删除
                  </span>
                </div>
              );
            })}
          </div>
          <Button type="primary" onClick={() => addInfo()} loading={rejectBtnLoading}>
            <PlusOutlined />
            发票信息
          </Button>
        </FormItem>
        <FormItem label="快递信息">
          <div className="mb mt">
            {invoiceDeliveryDTOList.map((item: any) => {
              return (
                <div className={styles.expressWrap} key={item.id}>
                  <div>发票名称：{item.name}</div>
                  <div>快递单号：{item.deliveryNo}</div>
                  <span
                    className=" mb"
                    style={{ color: '#1890ff', cursor: 'pointer' }}
                    onClick={() => handleDelyClickEdit(item)}
                  >
                    编辑
                  </span>
                  <span
                    className="ml mr"
                    style={{ color: '#1890ff', cursor: 'pointer' }}
                    onClick={() => showDeleteDleyConfirm(item)}
                  >
                    删除
                  </span>
                </div>
              );
            })}
          </div>
          <Button type="primary" onClick={() => addInfoDely()} loading={rejectBtnLoading}>
            <PlusOutlined />
            发票快递信息
          </Button>
        </FormItem>
        <FormItem
          label="备注信息"
          name="memo"
          className="mt mb"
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
