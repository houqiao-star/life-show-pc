import type { FC } from 'react';
import { Image, Card } from 'antd';
import type { DetailInfoType } from '@/pages/work/data.d';
import styles from '@/assets/less/pages/work/design.less';
// import type { AttachmentFileType } from '@/pages/work/expense/data';

// const { Panel } = Collapse;
// type FileListMapType = {
//   designPics: AttachmentFileType[];
//   designFiles: AttachmentFileType[];
//   [key: string]: unknown;
// };
export type operationType = 'design' | 'bill' | 'deliver' | 'expence' | 'invoice';
export type InfoType = {
  info: DetailInfoType;
  // fileListMap: FileListMapType;
  type: operationType;
};
const DecorateInfo: FC<InfoType> = (props) => {
  const { info } = props;
  const list = info.attachments.filter((item) => item.bizType === 70);
  return (
    <Card title="工厂业务验收" style={{ marginTop: '10px' }}>
      {Array.isArray(list) && list.length ? (
        <div className={styles.imgWrap}>
          {(list || []).map((item: any) => (
            <div className="mr">
              <Image
                width="80px"
                className="mr"
                height="80px"
                src={`${item.attachmentUrl}_100w`}
                preview={{ src: item.attachmentUrl }}
                alt="租赁合同"
              />
            </div>
          ))}
        </div>
      ) : (
        ''
      )}

      {(Array.isArray(list) && !list.length) || !list ? (
        <div className="font-gray img-row">暂无</div>
      ) : (
        ''
      )}
    </Card>
  );
};

export default DecorateInfo;
