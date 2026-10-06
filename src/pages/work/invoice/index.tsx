import React, { useState, useRef } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { QuestionCircleOutlined } from '@ant-design/icons';
import type { ProColumns, ActionType } from '@ant-design/pro-table';
import ProTable from '@ant-design/pro-table';
import { Tooltip } from 'antd';
import { Link, useActivate } from 'umi';
import { queryInvoiceList } from '@/services/work';
import TableForm from './components/TableForm';
import type { ParamsType } from '@ant-design/pro-provider';
import RenderToolTip from '@/components/ToolTip';
import KeepAliveWrapper from '@/components/KeepAliveWrapper';
import type { TableListItem } from '@/pages/work/bill/data';

const getListData = async (params: ParamsType) => {
  const res = await queryInvoiceList({ ...params });
  res.data.data = res.data.records;
  return res.data;
};
const deliverStatusMap = { 0: '未开始', 1: '待处理', 2: '驳回待处理', 3: '已完成', 4: '驳回' };
// export const standardMap = {
//   0: '喷绘布挂牌店',
//   1: '彩钢条挂牌店',
//   2: 'PVC硬门头',
//   3: '发光字硬门头',
//   4: '形象店',
//   5: '小型车空间',
//   6: '车空间',
// };
export const ques = (
  <Tooltip className="pointer" title="工厂业务员通过时间">
    <QuestionCircleOutlined />
  </Tooltip>
);
const TableList: React.FC<ParamsType> = () => {
  const actionRef = useRef<ActionType>();
  // 获取搜索条件选择
  const [formParams, setFormParams] = useState({});
  const columns: ProColumns<TableListItem>[] = [
    {
      title: <span>报销二审时间</span>,
      dataIndex: 'operateDate',
      width: 150,
      render: (_, r) => <span>{r.prevDecorationApplyPhaseDTO.operateDate}</span>,
    },
    {
      title: '经销商',
      dataIndex: 'distributorName',
      render: (_, r) => <RenderToolTip name={r.distributorName} />,
    },
    {
      title: '门店名称',
      dataIndex: 'storeName',
      render: (_, r) => <RenderToolTip name={r.storeName} />,
    },
    { title: '装修类型', dataIndex: 'decorationTypeName' },
    { title: '门店老板', dataIndex: 'storeBossName' },
    { title: '门店手机', dataIndex: 'storePhone' },
    {
      title: '门店地址',
      dataIndex: 'storeAddress',
      width: 250,
      render: (_, r) => (
        <RenderToolTip
          name={`${r.provinceName}${r.cityName}${r.districtName}${r.storeAddress}`}
          width={250}
        />
      ),
    },
    {
      title: '装修标准',
      dataIndex: 'decorationStandardName',
      render: (_, { decorationStandardName }) => <span>{decorationStandardName ?? '-'}</span>,
    },
    {
      title: '申请类型',
      dataIndex: 'applyType',
      render: (_, r) => <span>{r.applyType === 1 ? '新建' : '翻修'}</span>,
    },
    {
      title: '开具发票状态',
      dataIndex: 'status',
      render: (_, r) => <span>{deliverStatusMap[r.decorationApplyPhaseDTO.status]}</span>,
    },
    {
      title: '操作',
      dataIndex: 'option',
      valueType: 'option',
      width: 50,
      fixed: 'right',
      align: 'right',
      render: (_, record) => {
        const { status } = record.decorationApplyPhaseDTO;
        return (
          <Link to={`/work/invoice/detail?applyId=${record.id}`}>
            {status === 1 || status === 2 ? '处理' : '查看'}
          </Link>
        );
      },
    },
  ];
  useActivate(() => {
    actionRef.current?.reload();
  });
  return (
    <PageContainer fixedHeader>
      <TableForm
        onFinish={async (values: any) => {
          actionRef.current?.reloadAndRest?.();
          setFormParams({ ...values });
        }}
        onReset={async (values: any) => {
          setFormParams({ ...values });
          actionRef.current?.reloadAndRest?.();
        }}
      />
      <ProTable<TableListItem>
        headerTitle="用户列表"
        actionRef={actionRef}
        params={formParams}
        rowKey="id"
        search={false}
        request={(params) => getListData(params)}
        columns={columns}
        rowSelection={false}
        scroll={{ x: 1300 }}
        rowClassName={(record: TableListItem) => {
          const { status } = record.decorationApplyPhaseDTO;
          return status === 2 ? 'font-red' : '';
        }}
      />
    </PageContainer>
  );
};

export default KeepAliveWrapper(TableList);
