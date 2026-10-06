import React from 'react';
import { Modal, Button, message } from 'antd';
import { uploadImg } from '@/services/common';
import EleSign from 'elesigncode';
import type { responseWidthData } from '@/services/response.d';
import { getUserSingImage } from '@/services/common';

export type ImgRes = {
  urlPrefix: string;
  path: string;
};

export type EleSignType = {
  init: () => void;
  moutedEle: (el: HTMLElement | null) => void;
  toPng: () => string;
  clear: () => void;
  isEmpty: () => boolean;
} | null;

const base64ToBlob = (urlData: string, type: string) => {
  const arr = urlData.split(',');
  const mime = type || 'image/jpeg';
  // 去掉url的头，并转化为byte
  const bytes = window.atob(arr[1]);
  // 处理异常,将ascii码小于0的转换为大于0
  const ab = new ArrayBuffer(bytes.length);
  // 生成视图（直接针对内存）：8位无符号整数，长度1个字节
  const ia = new Uint8Array(ab);
  for (let i = 0; i < bytes.length; i += 1) {
    ia[i] = bytes.charCodeAt(i);
  }
  return new Blob([ab], {
    type: mime,
  });
};

const SignModal: React.FC<{
  isSign: boolean;
  onHandleOk: (url: string) => void;
  onHandleCancel: () => void;
}> = (props) => {
  const [signImage, setSignImage] = React.useState('');
  const [eleSign, setEleSign] = React.useState<EleSignType>(null);
  const open = () => {
    const ele = document.getElementById('signArea');
    const eleSignInstance = new EleSign(); // 实例化对象
    eleSignInstance?.init(); // 初始化
    eleSignInstance?.moutedEle(ele);
    setEleSign(eleSignInstance);
  };
  const [confirmLoading, setConfirmLoading] = React.useState(false);
  const { isSign, onHandleOk, onHandleCancel } = props;
  React.useEffect(() => {
    if (isSign && !eleSign && !signImage) {
      open();
    }
  }, [isSign, eleSign, signImage]);
  React.useEffect(() => {
    getUserSingImage().then((res) => {
      if (res.data) {
        setSignImage(res.data);
      }
    });
  }, []);

  const handleOk = async () => {
    if (signImage) {
      onHandleOk(signImage);
      return;
    }
    const isEmpty = eleSign?.isEmpty();
    if (isEmpty) {
      message.warn('请在签名区域写入签名');
      return;
    }
    setConfirmLoading(true);
    const bs = eleSign?.toPng() || '';
    const param = new FormData(); // 创建form对象
    param.append('file', base64ToBlob(bs, ''), '签名.jpeg');
    const res: responseWidthData<ImgRes> = await uploadImg(param);
    const url = res.data.urlPrefix + res.data.path;
    message.success('上传成功');
    onHandleOk(url);
    setConfirmLoading(false);
  };
  const handleCancel = () => {
    onHandleCancel();
  };
  const clear = () => {
    eleSign?.clear();
  };
  return (
    <Modal
      title="请输入签名"
      okText="保存并提交"
      visible={isSign}
      onOk={handleOk}
      onCancel={handleCancel}
      confirmLoading={confirmLoading}
    >
      <img style={{ display: signImage ? 'block' : 'none', width: '100%' }} src={signImage} />
      <div
        style={{ width: '100%', height: '360px', display: signImage ? 'none' : 'block' }}
        id="signArea"
      ></div>
      <div>
        {signImage ? (
          <Button size="small" type="primary" onClick={() => setSignImage('')}>
            重写
          </Button>
        ) : (
          <Button size="small" type="primary" onClick={() => clear()}>
            清空
          </Button>
        )}
      </div>
    </Modal>
  );
};
export default SignModal;
