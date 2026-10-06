import React from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import type { ProColumns } from '@ant-design/pro-table';
import ProTable from '@ant-design/pro-table';
import list from './data/index';
import TableForm from './components/TableForm';

type itemType = {
  id: string;
};
const getListData: any = async () => {
  return { data: list };
};
const Test: React.FC = () => {
  const columns: ProColumns<itemType>[] = [
    {
      title: '名称',
      dataIndex: 'name',
    },
    {
      title: '编号',
      dataIndex: 'number',
    },
    {
      title: '基金类型',
      dataIndex: 'type',
    },
    {
      title: '来源',
      dataIndex: 'origin',
    },
    {
      title: '风险等级',
      dataIndex: 'riskLevel',
    },
  ];
  return (
    <PageContainer className="mt" fixedHeader>
      <TableForm></TableForm>
      <ProTable<itemType>
        headerTitle="基金列表"
        columns={columns}
        request={getListData}
        search={false}
      ></ProTable>
    </PageContainer>
  );
};
export default Test;
