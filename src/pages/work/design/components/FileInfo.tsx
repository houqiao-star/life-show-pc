import { Card, Image } from 'antd';
import FileCell from '@/components/FileCell';
import type { FC } from 'react';
import type { DataInfoType } from '../data.d';

const BaseInfo: FC<{ info: DataInfoType }> = (props) => {
  const { info } = props;
  return (
    <Card title="装修设计">
      <div>
        <span>装修公司: </span>
        <span>{info.distributorName}</span>
      </div>
      <div className="mt">
        <span>装修设计描述: </span>
        <span>{info.designDescription}</span>
      </div>
      <div className="fleft mt">
        <span className="mr">设计文件(图片): </span>
        <span>
          {info.designPics.map((item) => {
            return (
              <span key={item.id} className="mr">
                <Image width="80px" height="80px" src={item.attachmentUrl} />
              </span>
            );
          })}
        </span>
      </div>
      <div className="mt">
        <span>设计文件(文档): </span>
        <span>
          {info.designFiles.map((item) => {
            return <FileCell key={item.id} name={item.attachmentName} url={item.id} id={item.id} />;
          })}
        </span>
      </div>
    </Card>
  );
};

export default BaseInfo;
