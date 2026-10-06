import type { FC } from 'react';
import DownLoad from '@/pages/work/invoice/components/DownLoadTo';
import { useState } from 'react';
import { Button, Drawer } from 'antd';

const ExtraTool: FC<any> = (props) => {
  const { info } = props;
  const status: any = 'before';
  console.log(info);
  const [visible, setVisible] = useState(false);
  const onClose = () => {
    setVisible(false);
  };
  const onShow = () => {
    setVisible(true);
  };
  return (
    <>
      <Button type="link" onClick={onShow}>
        需要上传哪些文件
      </Button>
      <DownLoad status={status} info={info}></DownLoad>
      <Drawer
        title="需要上传哪些文件"
        placement="right"
        closable={false}
        onClose={onClose}
        visible={visible}
      >
        <p>1、发票及相应的复印件</p>
        <p>2、报销明细表</p>
      </Drawer>
    </>
  );
};
export default ExtraTool;
