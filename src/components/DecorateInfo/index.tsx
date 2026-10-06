import type { FC } from 'react';
import { Descriptions, Image, Card, Statistic } from 'antd';
import type { DetailInfoType } from '@/pages/work/data.d';
import FileCell from '@/components/FileCell';
import styles from '@/assets/less/pages/work/design.less';
import type { AttachmentFileType } from '@/pages/work/expense/data';
import { isWebpOrSvgEnd } from '@/utils/utils';

type FileListMapType = {
  designPics: AttachmentFileType[];
  designFiles: AttachmentFileType[];
  [key: string]: unknown;
};
export type operationType = 'design' | 'bill' | 'deliver' | 'expence' | 'invoice';
export type InfoType = {
  info: DetailInfoType;
  fileListMap: FileListMapType;
  type: operationType;
};
const DecorateInfo: FC<InfoType> = (props) => {
  const { info, fileListMap, type } = props;
  return (
    <Card title="装修信息" style={{ marginTop: '10px' }}>
      <Descriptions>
        {/* eslint-disable-next-line no-nested-ternary */}
        <Descriptions.Item label="装修公司" span={type === 'design' ? 3 : 1}>
          {info.decorationCompanyName}
        </Descriptions.Item>
        {type !== 'deliver' ? (
          <>
            {type === 'design' && (
              <Descriptions.Item label="预算审批金额" span={3}>
                {info.budget ? (
                  <Statistic
                    value={info.budget}
                    precision={2}
                    prefix="￥"
                    valueStyle={{ lineHeight: '100%' }}
                  />
                ) : null}
              </Descriptions.Item>
            )}
            {type === 'invoice' && (
              <Descriptions.Item label="报销金额" span={1}>
                {info.reimburse ? (
                  <Statistic
                    value={info.reimburse}
                    precision={2}
                    prefix="￥"
                    valueStyle={{ lineHeight: '100%' }}
                  />
                ) : null}
              </Descriptions.Item>
            )}
            <Descriptions.Item label="设计描述" span={type === 'design' ? 3 : 2}>
              {info.designText}
            </Descriptions.Item>
            <Descriptions.Item label="装修类型" span={3}>
              {info.decorationTypeName}
            </Descriptions.Item>
            <Descriptions.Item label="设计图片" span={3}>
              <div className={styles.imgWrap}>
                {fileListMap.designPics.map((item) => (
                  <span className={styles.imgItem} key={item.id}>
                    <Image
                      width="80px"
                      height="80px"
                      src={
                        isWebpOrSvgEnd(item.attachmentUrl)
                          ? item.attachmentUrl
                          : `${item.attachmentUrl}_100w`
                      }
                      preview={{ src: item.attachmentUrl }}
                      alt="租赁合同"
                    />
                  </span>
                ))}
              </div>
            </Descriptions.Item>
            <Descriptions.Item label="设计文件" span={3}>
              <div className={styles.imgWrap}>
                {fileListMap.designFiles.map((item) => (
                  <FileCell
                    url={item.attachmentUrl}
                    name={item.attachmentName}
                    key={item.id}
                    id={item.id}
                  />
                ))}
              </div>
            </Descriptions.Item>
          </>
        ) : null}
      </Descriptions>
    </Card>
  );
};

export default DecorateInfo;
