import { Button, Popconfirm, Card, Input, Form, message } from 'antd';

import { PlusOutlined } from '@ant-design/icons';
import React from 'react';
import { history } from 'umi';
import type { DataInfoType } from '../data.d';
import type { FC } from 'react';
import type { handleDesignParamsType } from '../detail';
import EditModal from './EditModal';
import SignModal from '@/components/SignModal/SignModal';
import { handleDeliver } from '@/services/work';
import styles from '@/assets/less/pages/work/design.less';
import { guid } from '@/utils/utils';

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
  const temp = info.deliveries.reduce((r, a) => {
    let d = r.find((e) => a.name === e.name);
    if (!d) {
      r.push((d = {}));
      d.name = a.name;
      d.id = guid();
      d.exprssArr = [];
    }
    d.exprssArr.push(a.deliveryNo);
    return r;
  }, []);
  const [sendInfo, setDeliveries] = React.useState(temp);
  const [submitting, setSubmitting] = React.useState(false);
  const [rejectBtnLoading, setRejectBtnLoading] = React.useState(false);
  const [editInfo, setDeliveryNo] = React.useState('');
  const [isShow, setIsShow] = React.useState(false);
  const [isSign, setIsSign] = React.useState(false);

  const layout = {
    labelCol: { span: 3 },
    wrapperCol: { span: 21 },
  };

  const showSingModal = () => {
    setIsSign(true);
  };

  const onFinish = () => {
    const values = form.getFieldsValue();
    const { memo } = values;
    const deliveryParams = sendInfo.reduce((pre, cur) => {
      const arr = cur.exprssArr.map((it) => {
        const obj = {
          name: cur.name,
          deliveryNo: it,
        };
        return obj;
      });
      return pre.concat(arr);
    }, []);
    const params: handleDesignParamsType = {
      memo,
      signImage,
      decorationApplyId: info.id,
      isPass: true,
      materialDeliveryDTOList: deliveryParams,
    };
    setSubmitting(true);
    const hide = message.loading('正在处理');
    handleDeliver(params)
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
      memo: memoStr,
    };
    handleDeliver(params)
      .then(() => {
        setRejectBtnLoading(false);
        hide();
        message.success('处理成功');
        history.goBack();
      })
      .catch(() => {
        hide();
        setRejectBtnLoading(false);
      });
  };
  // 添加一个发货信息
  const addInfo = () => {
    setIsShow(true);
    setDeliveryNo('');
  };
  const confirm = (item: any) => {
    const obj = sendInfo.filter((s) => s.id !== item.id);
    setDeliveries(obj);
  };
  const deleteTetx = '确定删除该物流信息吗？';

  const handleClickEdit = (item: any) => {
    setIsShow(true);
    setDeliveryNo(item);
  };
  const onValuesChange = (changedValues: Record<string, any>) => {
    // 修改memo值的时候
    if (changedValues && changedValues.hasOwnProperty('memo')) {
      setMemoStr(changedValues.memo);
    }
  };

  const reciveInfo = (value: any) => {
    const obj: any = sendInfo.find((s) => s.id === value.id);
    if (obj === undefined) {
      setDeliveries([...sendInfo, value]);
    } else {
      obj.name = value.name;
      obj.exprssArr = value.exprssArr;
      obj.id = value.id;
    }
  };
  return (
    <Card style={{ marginTop: '10px' }} title="模型管理">
      {isShow ? (
        <EditModal
          info={editInfo}
          setParent={reciveInfo}
          isShow={isShow}
          onHandleHide={() => setIsShow(false)}
        />
      ) : null}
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
        style={{ marginTop: 8 }}
        form={form}
        name="basic"
        initialValues={info}
        onFinish={showSingModal}
        onValuesChange={onValuesChange}
      >
        <FormItem label="物流信息">
          <div className="mb mt">
            {sendInfo.map((item, index) => {
              return (
                <div className={styles.expressWrap} key={index}>
                  <div>物料名称:{item.name}</div>
                  {item.exprssArr.map((it, idx) => {
                    return <div key={idx}>快递单号：{it}</div>;
                  })}
                  <span
                    className=" mb"
                    style={{ color: '#1890ff', cursor: 'pointer' }}
                    onClick={() => handleClickEdit(item)}
                  >
                    编辑
                  </span>
                  <Popconfirm
                    placement="top"
                    title={deleteTetx}
                    onConfirm={() => confirm(item)}
                    okText="确定"
                    cancelText="取消"
                  >
                    <span className="ml mr" style={{ color: '#1890ff', cursor: 'pointer' }}>
                      删除
                    </span>
                  </Popconfirm>
                </div>
              );
            })}
          </div>
          <Button type="primary" onClick={() => addInfo()} loading={rejectBtnLoading}>
            <PlusOutlined />
            发货信息
          </Button>
        </FormItem>
        <FormItem
          label="备注信息"
          name="memo"
          tooltip="处理完成可不填，驳回需填写驳回原因，最多300个字。"
        >
          <TextArea placeholder="请输入备注" maxLength={300} rows={4} />
        </FormItem>
        <FormItem wrapperCol={{ ...layout.wrapperCol, offset: 3 }} style={{ marginTop: 32 }}>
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
