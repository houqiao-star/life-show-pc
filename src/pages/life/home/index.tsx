import React, { useState, useRef } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import type { ProColumns, ActionType } from '@ant-design/pro-table';
import ProTable from '@ant-design/pro-table';
import { history, useActivate } from 'umi';
import { PlusOutlined } from '@ant-design/icons';
import type { ParamsType } from '@ant-design/pro-provider';

import { homeList, homeDelete } from '@/services/keep/home';
import TableForm from './components/TableForm';
import KeepAliveWrapper from '@/components/KeepAliveWrapper';
import dayjs from 'dayjs';
import weekday from 'dayjs/plugin/weekday';
import localData from 'dayjs/plugin/localeData';

import { Button, message, Modal } from 'antd';

dayjs.extend(weekday);
dayjs.extend(localData);
dayjs.locale('en');
dayjs.locale('vi');

const TableList: React.FC<ParamsType> = () => {
  const actionRef = useRef<ActionType>();
  const getListData = async (params: ParamsType) => {
    const res = await homeList({ ...params });
    res.data.data = res.data.records;
    return res.data;
  };
  const onDeleteItem = async (params: any) => {
    Modal.confirm({
      title: 'are you sure to delete ?',
      onOk: async () => {
        const res = await homeDelete({ id: params.id });
        if (res) {
          message.success('delete successfully');
          actionRef.current?.reload();
        }
      },
    });
  };
  const onPushSlimmingEdit = (val?: any) => {
    if (val) {
      history.push(`/life/home/detail?id=${val.id}`);
    } else {
      history.push(`/life/home/detail`);
    }
  };
  const [formParams, setFormParams] = useState({});
  const columns: ProColumns<any>[] = [
    {
      title: 'name',
      dataIndex: 'name',
      width: 150,
      render: (_, r) => <span>{r.name}</span>,
    },
    {
      title: 'area',
      dataIndex: 'area',
      width: 150,
      render: (_, r) => <span>{r.area}</span>,
    },
    {
      title: 'supporting',
      dataIndex: 'supporting',
      width: 150,
      render: (_, r) => <span>{r.supporting}</span>,
    },
    {
      title: 'content',
      dataIndex: 'content',
      width: 30,
      render: (_, r) => <span>{r.other ? '有' : '无'}</span>,
    },
    {
      title: '操作',
      dataIndex: 'option',
      valueType: 'option',
      width: 50,
      fixed: 'right',
      align: 'right',
      render: (_, r) => {
        return (
          <div>
            <a onClick={() => history.push(`/life/home/detail?id=${r.id}`)} className="mr">
              edit
            </a>
            <a onClick={() => onDeleteItem(r)}>delete</a>
          </div>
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
        headerTitle="homelist"
        actionRef={actionRef}
        params={formParams}
        rowKey="id"
        search={false}
        request={getListData}
        columns={columns}
        rowSelection={false}
        scroll={{ x: 300 }}
        pagination={{
          pageSize: 10,
          onChange: (page) => console.log(page),
        }}
      />
    </PageContainer>
  );
};

export default KeepAliveWrapper(TableList);
