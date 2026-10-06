import type { FC } from 'react';
import { Descriptions, Image, Card } from 'antd';
import type { FileListMapType } from '@/pages/work/data.d';
import FileCell from '@/components/FileCell';
import styles from '@/assets/less/pages/work/design.less';
import { isWebpOrSvgEnd } from '@/utils/utils';

const DecorateInfo: FC<{ fileListMap: FileListMapType }> = (props) => {
  const { fileListMap } = props;
  return (
    <Card title="报销材料" style={{ marginTop: '10px' }}>
      <Descriptions>
        <Descriptions.Item label="报销图片" span={3}>
          <div className={styles.imgWrap}>
            {fileListMap.reimburseImages.map((item) => (
              <span className={styles.imgItem} key={item.attachmentUrl}>
                <Image
                  width="80px"
                  height="80px"
                  src={
                    isWebpOrSvgEnd(item.attachmentUrl)
                      ? item.attachmentUrl
                      : `${item.attachmentUrl}_100w`
                  }
                  preview={{ src: item.attachmentUrl }}
                  alt="报销图片"
                />
              </span>
            ))}
          </div>
        </Descriptions.Item>
        <Descriptions.Item label="报销文档" span={3}>
          <div className={styles.imgWrap}>
            {fileListMap.reimburseFiles.map((item) => (
              <FileCell
                url={item.attachmentUrl}
                name={item.attachmentName}
                key={item.id}
                id={item.id}
              />
            ))}
          </div>
        </Descriptions.Item>
      </Descriptions>
    </Card>
  );
};

export default DecorateInfo;
