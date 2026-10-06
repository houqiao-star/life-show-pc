import { Button, message } from 'antd';
import { saveAs } from 'file-saver';

import React from 'react';
import type { DetailInfoType } from '@/pages/work/data.d';
import { downloadInvoice } from '@/services/work';
import type { downLoadParamsInfo } from '../detail';
import EditStepDown from './EditStepDown';

// type DesignInfoProps = Pick<DetailInfoType, 'billDescription' | 'billFiles'>;
type InfoFormProps = {
  info: DetailInfoType;
  status: any;
};
let phases: string[];
// console.log(saveAs)
const DownLoadInfo: React.FC<InfoFormProps> = (props) => {
  const { info, status } = props;
  const [submitting, setSubmitting] = React.useState(false);
  // 新加打印的审核节点
  const [isShow, setIsShow] = React.useState(false);
  const onHandleHide = () => {
    setIsShow(false);
  };
  const onOpenStep = () => {
    setIsShow(true);
  };
  // let defaultValue: string['20', '30', '40', '130', '140']
  // let defaultValue: string[] = []
  const onDown = () => {
    const hide = message.loading(props);
    setSubmitting(true);
    const params: downLoadParamsInfo = {
      decorationApplyId: info.id,
      phases,
    };
    downloadInvoice(params)
      .then((res) => {
        let name = '';
        const content = res.response.headers.get('content-disposition');
        if (!content) return;
        const name1 = content.split('filename=')[1]; // 获取filename的值
        name = decodeURIComponent(name1);
        if (res.data.type === 'application/json') {
          const reader = new FileReader();
          reader.readAsText(res.data, 'utf-8');
          reader.onload = () => {
            const data = JSON.parse(reader.result);
            console.log(data);
          };
        } else {
          // 移除name字符串前后双引号
          // eslint-disable-next-line no-useless-escape
          saveAs(res.data, name.replace(/^\"|\"$/g, ''));
        }
        setSubmitting(false);
        hide();
      })
      .catch(() => {
        hide();
        setSubmitting(false);
      });
  };
  const onHandleOk = (e: any) => {
    phases = e;
    onDown();
    setIsShow(false);
  };
  return (
    <>
      <EditStepDown
        status={status}
        isShow={isShow}
        onHandleHide={onHandleHide}
        onHandleOk={onHandleOk}
      ></EditStepDown>
      <Button type="primary" className="mt" loading={submitting} onClick={onOpenStep}>
        下载装修流程打印版
      </Button>
    </>
  );
};

export default DownLoadInfo;
