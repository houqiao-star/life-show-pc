import type { FC } from 'react';
import {
  CloudDownloadOutlined,
  FileWordFilled,
  FileExcelFilled,
  FilePdfFilled,
  FileExclamationFilled,
} from '@ant-design/icons';
import styles from '@/assets/less/pages/work/design.less';
import { downloadFile } from '@/services/common';
import { saveAs } from 'file-saver';

export type fileType = {
  url: string;
  name: string;
  id: string;
};
export type paramsType = {
  id: string;
};
const fileIcons = {
  doc: <FileWordFilled style={{ color: '#5D79FF', fontSize: '25px', marginRight: '5px' }} />,
  docx: <FileWordFilled style={{ color: '#5D79FF', fontSize: '25px', marginRight: '5px' }} />,
  xlsx: <FileExcelFilled style={{ color: '#11A657', fontSize: '25px', marginRight: '5px' }} />,
  xls: <FileExcelFilled style={{ color: '#11A657', fontSize: '25px', marginRight: '5px' }} />,
  pdf: <FilePdfFilled style={{ color: '#FF755D', fontSize: '25px', marginRight: '5px' }} />,
  default: (
    <FileExclamationFilled style={{ color: '#FF755D', fontSize: '25px', marginRight: '5px' }} />
  ),
};
const fileExt = (url: string) => {
  const ext = url.split('.').pop().toLowerCase();
  return fileIcons[ext] || fileIcons.default;
};

const FileCell: FC<fileType> = (props) => {
  const { name, url, id } = props;
  const download = () => {
    const param = {
      attachmentId: id,
    };
    downloadFile(param).then((res) => {
      let fileName = '';
      const content = res.response.headers.get('content-disposition');
      if (!content) return;
      const name1 = content.split('filename=')[1]; // 获取filename的值
      fileName = decodeURIComponent(name1);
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
        saveAs(res.data, fileName.replace(/^\"|\"$/g, ''));
      }
    });
  };
  return (
    <div className={styles.fileWrap} onClick={() => download()}>
      <span>
        {fileExt(url)}
        {name}
      </span>
      <CloudDownloadOutlined style={{ color: '#333', fontSize: '20px' }} />
    </div>
  );
};
export default FileCell;
