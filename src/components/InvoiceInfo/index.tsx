import { Card, Image, Descriptions } from 'antd';
import FileCell from '@/components/FileCell';
import React from 'react';
// import { Item } from 'gg-editor';
import ExpressModal from '@/components/ExpressModal';
import styles from '@/assets/less/pages/work/design.less';
import type { FC } from 'react';
import type { DetailInfoType, FileListMapType } from '../data.d';
import DownLoad from '@/pages/work/invoice/components/DownLoadTo';
import { isWebpOrSvgEnd } from '@/utils/utils';

const BaseInfo: FC<{ info: DetailInfoType; fileListMap: FileListMapType }> = (props) => {
  const { fileListMap, info } = props;
  const [isShow, setIsShow] = React.useState(false);
  const [deliveryNo, setDeliveryNo] = React.useState('');
  const invoiceImages = info.attachments.filter(
    (item) => item.bizType === 60 && item.attachmentType === 0,
  );
  console.log(fileListMap);
  const invoiceFiles = info.attachments.filter(
    (item) => item.bizType === 60 && item.attachmentType === 1,
  );
  const deliveries = info.deliveries.filter((item) => item.type === 2);
  const showExpress = (id: string) => {
    if (!id) return;
    setIsShow(true);
    setDeliveryNo(id);
  };
  return (
    <Card title="开具发票" extra={<DownLoad info={info} />} style={{ marginTop: '10px' }}>
      {isShow ? (
        <ExpressModal id={deliveryNo} isShow={isShow} onHandleHide={() => setIsShow(false)} />
      ) : null}
      <Descriptions>
        <Descriptions.Item label="发票图片" span={3}>
          <div className={styles.imgWrap}>
            {invoiceImages.map((item) => {
              return (
                <span key={item.id} className="mr">
                  <Image
                    width="80px"
                    height="80px"
                    preview={{ src: item.attachmentUrl }}
                    src={
                      isWebpOrSvgEnd(item.attachmentUrl)
                        ? item.attachmentUrl
                        : `${item.attachmentUrl}_100w`
                    }
                  />
                </span>
              );
            })}
          </div>
        </Descriptions.Item>
        <Descriptions.Item label="发票文档" span={3}>
          <div className={styles.imgWrap}>
            {invoiceFiles.map((item) => (
              <FileCell
                url={item.attachmentUrl}
                name={item.attachmentName}
                key={item.id}
                id={item.id}
              />
            ))}
          </div>
        </Descriptions.Item>
        {info.invoices && (
          <Descriptions.Item label="发票信息" span={3}>
            <div className={styles.imgWrap}>
              {info.invoices.map((item) => (
                <div className={styles.expressWrap} key={item.id}>
                  <div>{item.invoiceAmount}元</div>
                  <div>发票号码：{item.invoiceNo}</div>
                </div>
              ))}
            </div>
          </Descriptions.Item>
        )}
        {deliveries && (
          <Descriptions.Item label="快递信息" span={3}>
            <div className={styles.imgWrap}>
              {deliveries.map((item) => (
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

export default BaseInfo;
