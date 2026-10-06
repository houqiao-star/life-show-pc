import React from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import type { ProColumns } from '@ant-design/pro-table';
import ProTable from '@ant-design/pro-table';
import TableForm from './components/TableForm';
import list from './data/index';

type itemType = {
  id: string;
};
const loadData: any = async () => {
  return { data: list };
};
const Test: React.FC = () => {
  const columns: ProColumns<itemType>[] = [
    {
      title: '银行',
      dataIndex: 'name',
    },
    {
      title: '类型',
      dataIndex: 'type',
    },
    {
      title: '操作',
      render: () => {
        return <a>详情</a>;
      },
    },
  ];
  return (
    <PageContainer className="mt" fixedHeader>
      <TableForm></TableForm>
      <ProTable<itemType>
        headerTitle="银行列表"
        search={false}
        columns={columns}
        request={loadData}
      ></ProTable>
    </PageContainer>
  );
};
export default Test;
