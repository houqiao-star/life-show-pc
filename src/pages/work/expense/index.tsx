import React, { useState, useRef } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import type { ProColumns, ActionType } from '@ant-design/pro-table';
import ProTable from '@ant-design/pro-table';
import type { TableListItem, listParams } from './data.d';
import { queryExpenseList } from '@/services/work';
import { Link, useActivate } from 'umi';
import TableForm from './components/TableForm';
import type { ParamsType } from '@ant-design/pro-provider';
import { designStatusMap } from '../data.d';
import KeepAliveWrapper from '@/components/KeepAliveWrapper';
import RenderToolTip from '@/components/ToolTip';

const getListData = async (params: listParams) => {
  const res = await queryExpenseList({ ...params });
  res.data.data = res.data.records;
  return res.data;
};
const TableList: React.FC<ParamsType> = () => {
  const actionRef = useRef<ActionType>();
  const [formParams, setFormParams] = useState({});
  const columns: ProColumns<TableListItem>[] = [
    {
      title: '物料发货时间',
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
      width: 200,
      render: (_, r) => (
        <RenderToolTip
          width={200}
          name={`${r.provinceName}${r.cityName}${r.districtName}${r.storeAddress}`}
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
      title: '报销材料状态',
      dataIndex: 'status',
      render: (_, r) => <span>{designStatusMap[r.decorationApplyPhaseDTO.status]}</span>,
    },
    {
      title: '操作',
      dataIndex: 'option',
      valueType: 'option',
      width: 50,
      fixed: 'right',
      align: 'right',
      render: (_, r) => {
        const { status } = r.decorationApplyPhaseDTO;
        return status === 3 || status === 4 ? (
          <Link to={`/work/expense/detail?applyId=${r.id}`}>查看</Link>
        ) : (
          <Link to={`/work/expense/detail?applyId=${r.id}`}>处理</Link>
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
        headerTitle="报销材料"
        rowKey="id"
        actionRef={actionRef}
        params={formParams}
        search={false}
        columns={columns}
        rowSelection={false}
        scroll={{ x: 1300 }}
        rowClassName={(record: DesignDataItem) => {
          const { status } = record.decorationApplyPhaseDTO;
          return status === 2 ? 'font-red' : '';
        }}
        request={(params) => getListData(params)}
      />
    </PageContainer>
  );
};
export default KeepAliveWrapper(TableList);
