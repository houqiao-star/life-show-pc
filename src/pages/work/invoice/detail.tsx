import { Button } from 'antd';
import React, { useEffect } from 'react';
import type { Dispatch } from 'umi';
import type { AttachmentFileType, PhasesItemType, deliveries } from '../data';
import type { FileListMapType, DataType } from './data';
import type { FC } from 'react';
import { guid } from '@/utils/utils';
import { PageContainer } from '@ant-design/pro-layout';
import BaseInfo from '@/components/StoreBaseInfo';
import StepInfo from '@/components/StoreStepInfo';
import DecorateInfo from '@/components/DecorateInfo';
import ReimburseInfo from '@/components/ReimburseInfo';
import MaterialInfo from '@/components/MaterialInfo';
import InvoiceInfo from '@/components/InvoiceInfo';
import InvoiceForm from './components/InvoiceForm';
import { queryInvoiceDetail } from '@/services/work';
import { history } from 'umi';
import ErrorInfo from '@/components/ErrorInfo';
import StoreDepositDetail from '@/components/StoreDepositDetail';
import FatoryDetail from '@/components/FatoryDetail';
import type { expressType } from '@/pages/work/deliver/data';

type detailQuery = { applyId: string };
type BasicFormProps = {
  submitting: boolean;
  dispatch: Dispatch;
  location: {
    query: detailQuery;
  };
};

export type handleDesignParamsType = {
  decorationApplyId: string;
  designDescription?: string; // 装修设计描述
  designFiles?: { fileName: string; fileUrl: string }[];
  designImages?: string[];
  isPass: boolean; // 签名图片
  memo: string; // 备注
  signImage: string;
  storeOriginalImages?: string[];
};

export type downLoadParamsInfo = {
  decorationApplyId: string;
  phases?: string[];
};
const getData = (params: detailQuery) => {
  return queryInvoiceDetail(params);
};
const DesignDetail: FC<BasicFormProps> = (props) => {
  const { query } = props.location;
  // 1=首次待处理，2=驳回待处理，3=通过，4=驳回
  const [status, setStatus] = React.useState(1);
  const [, setNextStep] = React.useState<PhasesItemType>({
    id: '',
    memo: '',
    phase: 0,
    signImage: '',
    status: 1,
  });
  const [pageLoading, setPageLoading] = React.useState(false);
  const [fileListMap, setFileListMap] = React.useState<FileListMapType>({
    leasePics: [],
    designPics: [],
    storePics: [],
    designFiles: [],
    reimburseFiles: [],
    reimburseImages: [],
    billFiles: [],
    express: [],
  });
  const [info, setInfo] = React.useState<DataType>({
    id: '',
    designDescription: '', // 装修设计描述
    memo: '', // 审核备注
    decorationCompanyName: '',
    phase: 10,
    budget: '',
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
    materialDeliveryDTOList: [],
    invoiceDTOList: [],
    invoiceDeliveryDTOList: [],
    designText: '',
    billText: '',
    reimburseText: '',
    invoices: [],
    deliveriesIn: [],
    flagshipValidStockIn: '',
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
        // 获取附件中上传的设计图片
        const designPics = res.data.attachments.filter(
          (item: AttachmentFileType) => item.bizType === 20 && item.attachmentType === 0,
        );
        // 获取附件中上传的设计文档
        const designFiles = res.data.attachments.filter(
          (item: AttachmentFileType) => item.bizType === 20 && item.attachmentType === 1,
        );
        const leasePics = res.data.attachments.filter(
          (item: AttachmentFileType) => item.bizType === 10,
        );
        const storePics = res.data.attachments.filter(
          (item: AttachmentFileType) => item.bizType === 30 && item.attachmentType === 0,
        );
        const designDescription = (
          res.data.attachments.find(
            (item: AttachmentFileType) => item.bizType === 20 && item.attachmentType === 2,
          ) || { text: '' }
        ).text;
        // 装修公司描述
        const designTemp = res.data.attachments.filter(
          (item: AttachmentFileType) => item.bizType === 20 && item.attachmentType === 2,
        );
        const designText = designTemp.length && designTemp[0].text;
        // 物料清单描述
        const billTemp = res.data.attachments.find(
          (item: AttachmentFileType) => item.bizType === 40 && item.attachmentType === 2,
        );
        const billText = billTemp && billTemp.text;
        const reimburseTemp = res.data.attachments.find(
          (item: AttachmentFileType) => item.bizType === 50 && item.attachmentType === 2,
        );
        const reimburseText = reimburseTemp && reimburseTemp.text;

        const currentPhase: PhasesItemType = (res.data.phases || []).find(
          (item: PhasesItemType) => item.phase === 140,
        );
        const nextPhase: PhasesItemType = (res.data.phases || []).find(
          (item: PhasesItemType) => item.phase === 140,
        );
        const invoiceDTOList = res.data.attachments.filter(
          (item: AttachmentFileType) => item.bizType === 20 && item.attachmentType === 1,
        );
        const invoiceDeliveryDTOList = res.data.attachments.filter(
          (item: AttachmentFileType) => item.bizType === 20 && item.attachmentType === 1,
        );
        // 报销材料文件
        const reimburseFiles = res.data.attachments.filter(
          (item: AttachmentFileType) => item.bizType === 50 && item.attachmentType === 1,
        );
        // 报销材料图片
        const reimburseImages = res.data.attachments.filter(
          (item: AttachmentFileType) => item.bizType === 50 && item.attachmentType === 0,
        );
        // 物料清单文件
        const billFiles = res.data.attachments.filter(
          (item: AttachmentFileType) => item.bizType === 40 && item.attachmentType === 1,
        );
        // 物料发货信息（快递）
        const express = res.data.deliveries.filter((item: expressType) => item.type === 1);
        const invoices = res.data.invoices.map((item: deliveries) => item);
        const deliveriesIn = res.data.invoices.map((item: deliveries) => item);
        setNextStep(nextPhase);
        setStatus(currentPhase.status);
        const { memo } = currentPhase;
        const data = {
          ...res.data,
          memo,
          designDescription,
          designPics,
          designFiles,
          leasePics,
          storePics,
          invoiceDTOList,
          invoiceDeliveryDTOList,
          reimburseFiles,
          reimburseImages,
          billFiles,
          express,
          designText,
          billText,
          reimburseText,
          invoices,
          deliveriesIn,
        };
        setInfo((r) => data || r);
        setFileListMap({
          designPics,
          designFiles,
          leasePics,
          storePics,
          reimburseFiles,
          reimburseImages,
          billFiles,
          express,
        });
      })
      .catch(() => {
        // throw new Error(err);
      })
      .finally(() => {
        setPageLoading(false);
      });
  }, [query]);
  return (
    <PageContainer
      loading={pageLoading}
      fixedHeader
      header={{
        title: `单号：${info.id}`,
        extra: [
          <Button key="1" onClick={() => history.goBack()}>
            返回
          </Button>,
        ],
      }}
    >
      <StepInfo info={info} />
      <ErrorInfo nextRefusalMan={info.nextRefusalMan} />
      <BaseInfo info={info} fileListMap={fileListMap} />
      <StoreDepositDetail type={'design'} info={info}></StoreDepositDetail>
      <FatoryDetail type={'design'} info={info}></FatoryDetail>
      <DecorateInfo type={'invoice'} info={info} fileListMap={fileListMap} />
      <MaterialInfo info={info} fileListMap={fileListMap} />
      <ReimburseInfo info={info} fileListMap={fileListMap} />
      {status === 1 || status === 2 ? <InvoiceForm info={info}></InvoiceForm> : null}
      {status === 3 ? <InvoiceInfo info={info} fileListMap={fileListMap}></InvoiceInfo> : null}
    </PageContainer>
  );
};

export default DesignDetail;
