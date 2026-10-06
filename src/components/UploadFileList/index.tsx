import React from 'react';
import type { FC } from 'react';
import { Upload, Button, message } from 'antd';
import { history } from 'umi';
import { UploadOutlined } from '@ant-design/icons';
import type { UploadFile, UploadChangeParam } from 'antd/es/upload/interface';
import { uploadFileUrl } from '@/utils/utils';
import { errorHandler, tokenValidCodeList } from '@/utils/request';

type UploadPicProps = {
  fileList: UploadFile[];
  defaultFileList?: UploadFile[];
  maxCount?: number;
  onChange?: (info: UploadFile[]) => void;
};
const UploadPicList: FC<UploadPicProps> = (props) => {
  const { fileList, onChange, maxCount = 10, ...others } = props;
  const [innerFileList, setInnerFileList] = React.useState(fileList || []);
  const headers = {
    Authorization: localStorage.getItem('token') || '',
  };
  const handleChange = (p: UploadChangeParam) => {
    // 将上传失败的file状态置为error
    if (p.file.response && !p.file.response.success) {
      // eslint-disable-next-line no-param-reassign
      p.file.status = 'error';
      errorHandler({ response: p.file.response });
      if (tokenValidCodeList.find((c) => c === p.file.response.code)) {
        // 身份认证失败需重新登录
        history.push('/user/login');
      }
    }
    // 拼接成功上传的图片地址
    if (p.file.response && p.file.status === 'done') {
      const { urlPrefix, path } = p.file.response.data;
      // eslint-disable-next-line no-param-reassign
      p.file.url = urlPrefix + path;
    }
    // 组件内更新上传图片列表
    setInnerFileList(p.fileList);
    // 将上传成功的图片传到Form组件(数据自行需处理)
    onChange?.(p.fileList.filter((item) => item.status === 'done'));
  };
  const beforeUpload = (file: File): boolean | string => {
    if (file && file.size > 5120 * 1024) {
      message.warn('文件大小不能超过5M');
      return Upload.LIST_IGNORE;
    }
    return true;
  };
  // const { previewVisible, previewImage, fileList, previewTitle } = this.state;
  const uploadButton = (
    <div>
      <Button disabled={innerFileList.length >= maxCount} icon={<UploadOutlined />}>
        点击上传
      </Button>
    </div>
  );
  return (
    <>
      <Upload
        action={uploadFileUrl}
        headers={headers}
        fileList={innerFileList}
        onChange={handleChange}
        maxCount={maxCount}
        beforeUpload={beforeUpload}
        {...others}
      >
        {uploadButton}
      </Upload>
    </>
  );
};

export default UploadPicList;
