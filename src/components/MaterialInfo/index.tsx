import type { FC } from 'react';
import React from 'react';
import { Descriptions, Card } from 'antd';
import type { AttachmentFileType, DetailInfoType } from '@/pages/work/data.d';
import ExpressModal from '@/components/ExpressModal';
import FileCell from '@/components/FileCell';
import styles from '@/assets/less/pages/work/design.less';
import type { expressType } from '@/pages/work/expense/data';

type FileListMapType = {
  billFiles: AttachmentFileType[];
  express?: expressType[];
  [key: string]: unknown;
};

const DecorateInfo: FC<{ info: DetailInfoType; fileListMap: FileListMapType }> = (props) => {
  const { info, fileListMap } = props;
  const [isShow, setIsShow] = React.useState(false);
  const [deliveryNo, setDeliveryNo] = React.useState('');
  const showExpress = (id: string) => {
    if (!id) return;
    setIsShow(true);
    setDeliveryNo(id);
  };
  return (
    <Card title="物料信息" style={{ marginTop: '10px' }}>
      {isShow ? (
        <ExpressModal id={deliveryNo} isShow={isShow} onHandleHide={() => setIsShow(false)} />
      ) : null}
      <Descriptions>
        <Descriptions.Item label="清单描述" span={3}>
          {info.billText}
        </Descriptions.Item>
        <Descriptions.Item label="物料清单" span={3}>
          <div className={styles.imgWrap}>
            {fileListMap.billFiles.map((item) => (
              <FileCell
                url={item.attachmentUrl}
                name={item.attachmentName}
                key={item.id}
                id={item.id}
              />
            ))}
          </div>
        </Descriptions.Item>
        {fileListMap.express && (
          <Descriptions.Item label="发货信息" span={3}>
            <div className={styles.imgWrap}>
              {fileListMap.express.map((item) => (
                <div
                  className={styles.expressWrap}
                  key={item.id}
                  onClick={() => showExpress(item.deliveryNo)}
                >
                  <div>{item.name}</div>
                  <div>快递单号：{item.deliveryNo}</div>
                </div>
              ))}
            </div>
          </Descriptions.Item>
        )}
      </Descriptions>
    </Card>
  );
};

export default DecorateInfo;
