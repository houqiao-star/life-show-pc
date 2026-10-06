import { Descriptions, Image, Card } from 'antd';
import type { FC } from 'react';
import type { AttachmentFileType, DetailInfoType } from '@/pages/work/data.d';

import styles from '@/assets/less/pages/work/design.less';
import { isWebpOrSvgEnd } from '@/utils/utils';

export type FileListMapType = {
  leasePics: AttachmentFileType[];
  storePics?: AttachmentFileType[];
};

const BaseInfo: FC<{
  info: DetailInfoType;
  isShowStorePics?: boolean;
  fileListMap: FileListMapType;
}> = (props) => {
  const { info, fileListMap, isShowStorePics } = props;
  return (
    <Card title="门店信息" style={{ marginTop: '10px' }}>
      <Descriptions>
        {info.storeName !== null && (
          <Descriptions.Item label="门店名称">{info.storeName}</Descriptions.Item>
        )}
        {info.storeNo !== null && (
          <Descriptions.Item label="门店编号">{info.storeNo}</Descriptions.Item>
        )}
        {info.distributorName !== null && (
          <Descriptions.Item label="经销商">{info.distributorName}</Descriptions.Item>
        )}
        {info.storeBrandName !== null && (
          <Descriptions.Item label="主营品牌">{info.storeBrandName}</Descriptions.Item>
        )}
        {info.storeBossName !== null && (
          <Descriptions.Item label="门店老板">{info.storeBossName}</Descriptions.Item>
        )}
        {info.storePhone !== null && (
          <Descriptions.Item label="门店手机">{info.storePhone}</Descriptions.Item>
        )}
        <Descriptions.Item label="门店地址" span={3}>{`${info.provinceName || ''}${
          info.cityName || ''
        }${info.districtName || ''}${info.storeAddress}`}</Descriptions.Item>
        {info.validStockIn !== null && (
          <Descriptions.Item label="近90天有效入库">{info.validStockIn}</Descriptions.Item>
        )}
        {info.protection !== null && (
          <Descriptions.Item label="近90天轮胎保">{info.protection}</Descriptions.Item>
        )}
        {info.flagshipValidStockIn !== null && (
          <Descriptions.Item label="近90天旗舰产品入库">
            {info.flagshipValidStockIn}
          </Descriptions.Item>
        )}
        {info.applyType !== null && (
          <Descriptions.Item label="申请类型">
            {info.applyType === 1 ? '新建' : '翻新'}
          </Descriptions.Item>
        )}
        {info.decorationStandardName !== null && (
          <Descriptions.Item label="装修标准">{info.decorationStandardName}</Descriptions.Item>
        )}
        {info.ownershipType !== null && (
          <Descriptions.Item label="自有/租赁">
            {info.ownershipType === 1 ? `租赁，已租赁${info.leaseYear}年` : '自有'}
          </Descriptions.Item>
        )}
        {info.storeHeadWidth ? (
          <Descriptions.Item label="门头宽度">{info.storeHeadWidth}</Descriptions.Item>
        ) : null}
        {info.indoorDepth ? (
          <Descriptions.Item label="室内纵深">{info.indoorDepth}</Descriptions.Item>
        ) : null}
        {info.storeHeadInstallPosition ? (
          <Descriptions.Item label="门头安装位置">
            {info.storeHeadInstallPosition === 20 ? '其他位置' : '主门头位置'}
          </Descriptions.Item>
        ) : null}
      </Descriptions>
      {fileListMap.leasePics !== null && (
        <div className="fleft">
          <div className="mb" style={{ height: '80px' }}>
            租赁合同：
          </div>
          <div className={styles.imgWrap}>
            {fileListMap.leasePics.map((item) => (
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
        </div>
      )}
      {info.attachments?.find((item) => item.bizType === 15) ? (
        <div className="fleft">
          <div className="mb" style={{ height: '80px' }}>
            门头全景照：
          </div>
          <div className={styles.imgWrap}>
            {info.attachments
              .filter((todo) => todo.bizType === 15)
              .map((item) => (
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
                    alt="门头全景照"
                  />
                </span>
              ))}
          </div>
        </div>
      ) : null}
      {isShowStorePics ? (
        <div className="fleft">
          <div className="mb" style={{ height: '80px' }}>
            门店原始图片：
          </div>
          <div className={styles.imgWrap}>
            {fileListMap.storePics?.map((item) => (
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
                  alt="门店照片"
                />
              </span>
            ))}
          </div>
        </div>
      ) : null}
    </Card>
  );
};

export default BaseInfo;
