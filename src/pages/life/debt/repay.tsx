import React, { useState, useRef } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import type { ProColumns, ActionType } from '@ant-design/pro-table';
import ProTable from '@ant-design/pro-table';
import { history, useActivate } from 'umi';
import { PlusOutlined } from '@ant-design/icons';
import type { ParamsType } from '@ant-design/pro-provider';

import { debtRepayList } from '@/services/keep/debt';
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
const TableList: React.FC<ParamsType> = (props) => {
  const { location } = props;
  const getListData = async (params: ParamsType) => {
    const res = await debtRepayList({ ...params, debt_id: location.query.id });
    res.data.data = res.data;
    return res.data;
  };
  const onPushSlimmingEdit = (val?: any) => {
    if (val) {
      history.push(`/life/debt/detail?id=${val.id}`);
    } else {
      history.push(`/life/debt/detail`);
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
      title: 'createTime',
      dataIndex: 'createTime',
      width: 150,
      render: (_, r) => <span>{r.createTime}</span>,
    },
    {
      title: 'endTime',
      dataIndex: 'endTime',
      width: 150,
      render: (_, r) => <span>{r.endTime}</span>,
    },
    {
      title: 'amount',
      dataIndex: 'amount',
      width: 130,
      render: (_, r) => <span>{r.amount}</span>,
    },
    {
      title: 'remain_amount',
      dataIndex: 'remain_amount',
      width: 130,
      render: (_, r) => <span>{r.remain_amount}</span>,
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
