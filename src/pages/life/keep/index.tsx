import React, { useState, useRef } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import type { ProColumns, ActionType } from '@ant-design/pro-table';
import ProTable from '@ant-design/pro-table';
import { history, useActivate } from 'umi';
import { PlusOutlined } from '@ant-design/icons';
import type { ParamsType } from '@ant-design/pro-provider';

import { slimmingList } from '@/services/keep/slimming';
import TableForm from './components/TableForm';
import KeepAliveWrapper from '@/components/KeepAliveWrapper';
import dayjs from 'dayjs';
import weekday from 'dayjs/plugin/weekday';
import localData from 'dayjs/plugin/localeData';

import { Button } from 'antd';

dayjs.extend(weekday);
dayjs.extend(localData);
dayjs.locale('en');
dayjs.locale('vi');

const TableList: React.FC<ParamsType> = () => {
  const getListData = async (params: ParamsType) => {
    const res = await slimmingList({ ...params });
    res.data.data = res.data;
    return res.data;
  };
  const onPushSlimmingEdit = (val?: any) => {
    if (val) {
      history.push(`/life/keep/detail?id=${val.id}`);
    } else {
      history.push(`/life/keep/detail`);
    }
  };
  const actionRef = useRef<ActionType>();
  const [formParams, setFormParams] = useState({});
  const columns: ProColumns<any>[] = [
    {
      title: 'name',
      dataIndex: 'name',
      width: 150,
      render: (_, r) => <span>{r.name}</span>,
    },
    {
      title: 'beginDate',
      dataIndex: 'beginDate',
      width: 150,
      render: (_, r) => <span>{r.beginDate}</span>,
    },
    {
      title: 'endDate',
      dataIndex: 'endDate',
      width: 150,
      render: (_, r) => <span>{r.endDate}</span>,
    },
    {
      title: 'content',
      dataIndex: 'content',
      width: 30,
      render: (_, r) => <span>{r.content ? '有' : '无'}</span>,
    },
    {
      title: '操作',
      dataIndex: 'option',
      valueType: 'option',
      width: 50,
      fixed: 'right',
      align: 'right',
      render: (_, r) => {
        const { status } = { status: 4 };
        return (
          <a onClick={() => history.push(`/life/keep/detail?id=${r.id}`)}>
            {status === 3 || status === 4 ? '查看' : '处理'}
          </a>
        );
      },
    },
  ];
  useActivate(() => {
    actionRef.current?.reload();
  });
  return (
    <PageContainer
      extra={
        <div>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            className="ml"
            onClick={() => onPushSlimmingEdit()}
          />
        </div>
      }
      fixedHeader
    >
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
      <ProTable<any>
        headerTitle="keeplist"
        actionRef={actionRef}
        params={formParams}
        rowKey="id"
        search={false}
        request={getListData}
        columns={columns}
        rowSelection={false}
        scroll={{ x: 300 }}
      />
    </PageContainer>
  );
};

export default KeepAliveWrapper(TableList);
