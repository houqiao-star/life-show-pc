import React, { useRef } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import type { ProColumns, ActionType } from '@ant-design/pro-table';
import ProTable from '@ant-design/pro-table';
// import list from './data/index';
import { history } from 'umi';
import TableForm from './components/TableForm';
import { stockList } from '@/services/finance';
import { Button } from 'antd';

type itemType = {
  id: string;
};
const getListData: any = async (p: any) => {
  return new Promise((resolve) => {
    stockList({ ...p }).then((res) => {
      return resolve({ data: res.data.records });
    });
  });
};
const Test: React.FC = () => {
  const actionRef = useRef<ActionType>();
  const [formParams, setFormParams] = React.useState({});
  const onOpenEdit = (row?: any) => {
    if (row && row.id) {
      history.push(`/life/financing/edit?id=${row.id}`);
      return;
    }
    history.push(`/life/financing/edit`);
  };
  const onJoinDetail = (row?: any) => {
    history.push(`/life/financing/detail?id=${row.id}`);
  };
  const columns: ProColumns<itemType>[] = [
    {
      title: 'title',
      dataIndex: 'name',
    },
    {
      title: 'position',
      dataIndex: 'position',
    },
    {
      title: 'target_position',
      dataIndex: 'target_position',
    },
    {
      title: 'cost',
      dataIndex: 'cost',
    },
    {
      title: 'target_cost',
      dataIndex: 'target_cost',
    },
    {
      title: 'type',
      dataIndex: 'type',
    },
    {
      title: 'owned',
      dataIndex: 'owned',
    },
    {
      title: '操作',
      width: '200px',
      render: (text, record) => [
        <a
          key="detailtable"
          onClick={() => {
            onJoinDetail(record);
          }}
        >
          查看
        </a>,
        <a
          key="editable"
          className="ml"
          onClick={() => {
            onOpenEdit(record);
          }}
        >
          编辑
        </a>,
      ],
    },
  ];
  return (
    <PageContainer
      className="mt"
      fixedHeader
      extra={[
        <Button onClick={() => onOpenEdit()} key={1}>
          新增
        </Button>,
      ]}
    >
      <TableForm
        onFinish={async (values: any) => {
          setFormParams({ ...values });
          actionRef.current?.reloadAndRest?.();
        }}
        onReset={async (values: any) => {
          setFormParams({ ...values });
          actionRef.current?.reloadAndRest?.();
        }}
      />
      <ProTable<itemType>
        headerTitle="stockList"
        actionRef={actionRef}
        params={formParams}
        columns={columns}
        request={getListData}
        search={false}
        pagination={{
          pageSize: 10,
          onChange: (page) => console.log(page),
        }}
      />
    </PageContainer>
  );
};
export default Test;
