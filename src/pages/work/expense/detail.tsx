import React, { useState, useEffect } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { guid } from '@/utils/utils';
import { Button } from 'antd';
import { history } from 'umi';
import type {
  DataInfoType,
  FileListMapType,
  AttachmentFileType,
  expressType,
  PhasesItemType,
} from './data.d';
import BaseInfo from '@/components/StoreBaseInfo';
import StepInfo from '@/components/StoreStepInfo';
import DecorateInfo from '@/components/DecorateInfo';
import MaterialInfo from '@/components/MaterialInfo';
import ReimburseInfo from '@/components/ReimburseInfo';
import InfoForm from './components/InfoForm';
import { queryExpenseDetail } from '@/services/work';
import ErrorInfo from '@/components/ErrorInfo';
import StoreDepositDetail from '@/components/StoreDepositDetail';
import FatoryDetail from '@/components/FatoryDetail';

type detailQuery = {
  applyId: string;
};
type BasicFormProps = {
  location: {
    query: detailQuery;
  };
};
const getData = (params: detailQuery) => {
  return queryExpenseDetail(params);
};
const ExpenseDetail: React.FC<BasicFormProps> = (props) => {
  const { query } = props.location;
  const [pageLoading, setPageLoading] = useState(true);
  const [status, setStatus] = useState(1);
  const [info, setInfo] = useState<DataInfoType>({
    id: '',
    designDescription: '', // 装修设计描述
    memo: '', // 审核备注
    storeName: '',
    distributorName: '',
    storeBrandName: '',
    storeBossName: '',
    storePhone: '',
    storeAddress: '',
    validStockIn: '',
    protection: '',
    applyType: 1, // 1 新建 0翻新
    decorationStandard: 0,
    ownershipType: 1, // 1 租赁 0 自有
    leaseYear: 0, // 租赁年限
    phases: [],
    attachments: [],
    designPics: [],
    designFiles: [],
    leasePics: [],
    storePics: [],
    billFiles: [],
    designText: '',
    express: [],
    reimburseImages: [],
    reimburseFiles: [],
    billText: '',
    flagshipValidStockIn: '',
  });
  const [fileListMap, setFileListMap] = useState<FileListMapType>({
    leasePics: [],
    designPics: [],
    storePics: [],
    designFiles: [],
    billFiles: [],
    express: [],
    reimburseImages: [],
    reimburseFiles: [],
  });
  useEffect(() => {
    setPageLoading(true);
    getData(query)
      .then((res) => {
        res.data.attachments = (res.data.attachments || []).map((item: AttachmentFileType) => {
          item.name = item.attachmentName;
          item.url = item.attachmentUrl;
          item.status = 'done';
          item.uid = guid();
          return item;
        });
        const { attachments, deliveries, phases } = res.data;
        // 租赁合同图片
        const leasePics = attachments.filter(
          (item: AttachmentFileType) => item.bizType === 10 && item.attachmentType === 0,
        );
        // 装修设计图片
        const designPics = attachments.filter(
          (item: AttachmentFileType) => item.bizType === 20 && item.attachmentType === 0,
        );
        // 装修设计文件
        const designFiles = attachments.filter(
          (item: AttachmentFileType) => item.bizType === 20 && item.attachmentType === 1,
        );
        // 装修公司描述
        const designTemp = attachments.filter(
          (item: AttachmentFileType) => item.bizType === 20 && item.attachmentType === 2,
        );
        const designText = designTemp.length && designTemp[0].text;
        // 物料清单文件
        const billFiles = attachments.filter(
          (item: AttachmentFileType) => item.bizType === 40 && item.attachmentType === 1,
        );
        // 物料清单描述
        const billTemp = attachments.find(
          (item: AttachmentFileType) => item.bizType === 40 && item.attachmentType === 2,
        );
        const billText = billTemp && billTemp.text;
        // 门店原始图片
        const storePics = attachments.filter(
          (item: AttachmentFileType) => item.bizType === 30 && item.attachmentType === 0,
        );
        // 物料发货信息（快递）
        const express = deliveries.filter((item: expressType) => item.type === 1);
        // 报销材料图片
        const reimburseImages = attachments.filter(
          (item: AttachmentFileType) => item.bizType === 50 && item.attachmentType === 0,
        );
        // 报销材料文件
        const reimburseFiles = attachments.filter(
          (item: AttachmentFileType) => item.bizType === 50 && item.attachmentType === 1,
        );
        // 当前步骤的状态
        const current = (phases || []).find((item: PhasesItemType) => item.phase === 110);
        setStatus(current.status);
        const data = {
          ...res.data,
          leasePics,
          designPics,
          designFiles,
          billFiles,
          storePics,
          designText,
          express,
          reimburseImages,
          reimburseFiles,
          billText,
        };
        setInfo(data);
        setFileListMap({
          leasePics,
          designPics,
          designFiles,
          billFiles,
          storePics,
          express,
          reimburseImages,
          reimburseFiles,
        });
      })
      .catch(() => {
        setPageLoading(false);
      })
      .finally(() => {
        setPageLoading(false);
      });
  }, [query]);
  return (
    <PageContainer
      loading={pageLoading}
      header={{
        title: `单号：${info.id}`,
        extra: [
          <Button key="1" onClick={() => history.goBack()}>
            返回
          </Button>,
        ],
      }}
      fixedHeader
    >
      <StepInfo info={info} />
      <ErrorInfo nextRefusalMan={info.nextRefusalMan} />
      <BaseInfo info={info} fileListMap={fileListMap} isShowStorePics={true} />
      <StoreDepositDetail type={'design'} info={info}></StoreDepositDetail>
      <FatoryDetail type={'design'} info={info}></FatoryDetail>
      <DecorateInfo type={'expence'} info={info} fileListMap={fileListMap} />
      <MaterialInfo info={info} fileListMap={fileListMap} />
      {status === 1 || status === 2 ? (
        <InfoForm info={info} />
      ) : (
        <ReimburseInfo info={info} fileListMap={fileListMap} />
      )}
    </PageContainer>
  );
};
export default ExpenseDetail;
