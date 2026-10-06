import { Button } from 'antd';
import React, { useEffect } from 'react';
import type { Dispatch } from 'umi';
import { history } from 'umi';
import type {
  AttachmentFileType,
  DetailInfoType,
  PhasesItemType,
  FileListMapType,
  expressType,
  deliveries,
} from './data.d';
import type { FC } from 'react';
import { guid } from '@/utils/utils';
import { PageContainer } from '@ant-design/pro-layout';
import BaseInfo from '@/components/StoreBaseInfo';
import StepInfo from '@/components/StoreStepInfo';
import DecorateInfo from '@/components/DecorateInfo';
import MaterialInfo from '@/components/MaterialInfo';
import InfoForm from './components/InfoForm';
import { queryDeliverDetail } from '@/services/work';
import ErrorInfo from '@/components/ErrorInfo';
import StoreDepositDetail from '@/components/StoreDepositDetail';
import FatoryDetail from '@/components/FatoryDetail';

type detailQuery = { id: string };
type BasicFormProps = {
  submitting: boolean;
  dispatch: Dispatch;
  location: {
    query: detailQuery;
  };
};

export type handleDesignParamsType = {
  decorationApplyId: string;
  designImages?: string[];
  isPass: boolean; // 签名图片
  memo: string; // 备注
  signImage?: string;
  storeOriginalImages?: string[];
  materialDeliveryDTOList?: deliveries[];
};
// 装修标准map
// export const standardMap = {
//   0: '喷绘布挂牌店',
//   1: '彩钢条挂牌店',
//   2: 'PVC硬门头',
//   3: '发光字硬门头',
//   4: '形象店',
//   5: '小型车空间',
//   6: '车空间',
// };
export const checkStepMap = {
  '10': '提交申请',
  '20': '经销商审核',
  '25': '零售顾问审核',
  '30': '工厂业务审核',
  '40': '装修设计',
  '50': '工厂一审',
  '60': '工厂二审',
  '70': '工厂三审',
  '80': '工厂四审',
  '90': '物料清单',
  '100': '物料发货',
  '110': '报销材料',
  '115': '工厂业务验收',
  '120': '报销一审',
  '130': '报销二审',
  '140': '开具发票',
};
const getData = (id: string) => {
  return queryDeliverDetail(id);
};
const DeliverDetail: FC<BasicFormProps> = (props) => {
  const { query } = props.location;
  // 1=首次待处理，2=驳回待处理，3=通过，4=驳回
  const [status, setStatus] = React.useState(1);
  const [pageLoading, setPageLoading] = React.useState(false);
  const [fileListMap, setFileListMap] = React.useState<FileListMapType>({
    leasePics: [],
    designPics: [],
    storePics: [],
    designFiles: [],
    // materialDeliveryDTOList: [],
    billFiles: [],
    express: [],
    reimburseImages: [],
    reimburseFiles: [],
    designText: '',
    billTemp: '',
    billText: '',
  });
  const [info, setInfo] = React.useState<DetailInfoType>({
    id: '',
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
    decorationContractId: 0,
    ownershipType: 1, // 1 租赁 0 自有
    leaseYear: 0, // 租赁年限
    phases: [],
    phase: 0,
    attachments: [],
    designPics: [],
    designFiles: [],
    leasePics: [],
    storeNo: '',
    budget: '',
    decorationCompanyName: '',
    deliveries: [],
    storePics: [],
    // materialDeliveryDTOList: [],
    billText: '',
    billFiles: [],
    express: [],
    reimburseImages: [],
    reimburseFiles: [],
    designText: '',
    billTemp: '',
    flagshipValidStockIn: '',
  });
  useEffect(() => {
    setPageLoading(true);
    getData(query.id)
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
        const designText = (
          res.data.attachments.find(
            (item: AttachmentFileType) => item.bizType === 20 && item.attachmentType === 2,
          ) || { text: '' }
        ).text;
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
        const billFiles = res.data.attachments.filter(
          (item: AttachmentFileType) => item.bizType === 40 && item.attachmentType === 1,
        );
        const reimburseImages = res.data.attachments.filter(
          (item: AttachmentFileType) => item.bizType === 50 && item.attachmentType === 0,
        );
        const reimburseFiles = res.data.attachments.filter(
          (item: AttachmentFileType) => item.bizType === 50 && item.attachmentType === 1,
        );
        const express = res.data.deliveries.filter((item: expressType) => item.type === 1);
        // 物料清单描述
        const billTemp = res.data.attachments.find(
          (item: AttachmentFileType) => item.bizType === 40 && item.attachmentType === 2,
        );
        const billText = billTemp && billTemp.text;
        const currentPhase: PhasesItemType = (res.data.phases || []).find(
          (item: PhasesItemType) => item.phase === 100,
        );
        setStatus(currentPhase.status);
        const { memo } = currentPhase;
        const data = {
          ...res.data,
          memo,
          designPics,
          designFiles,
          // materialDeliveryDTOList: [],
          leasePics,
          storePics,
          express,
          reimburseImages,
          billFiles,
          reimburseFiles,
          designText,
          billTemp,
          billText,
        };
        setInfo((r) => data || r);
        setFileListMap({
          designPics,
          // materialDeliveryDTOList: [],
          designFiles,
          leasePics,
          storePics,
          express,
          reimburseImages,
          billFiles,
          reimburseFiles,
          designText,
          billTemp,
          billText,
        });
      })
      .catch((err: any) => {
        console.log(err);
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
      <BaseInfo info={info} isShowStorePics={true} fileListMap={fileListMap} />
      <StoreDepositDetail type={'design'} info={info}></StoreDepositDetail>
      <FatoryDetail type={'design'} info={info}></FatoryDetail>
      <DecorateInfo type={'deliver'} info={info} fileListMap={fileListMap} />
      <MaterialInfo info={info} fileListMap={fileListMap} />
      {status === 1 || status === 2 ? <InfoForm info={info} /> : null}
    </PageContainer>
  );
};

export default DeliverDetail;
