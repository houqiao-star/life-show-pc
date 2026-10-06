import React, { useState, useRef } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import type { ProColumns, ActionType } from '@ant-design/pro-table';
import ProTable from '@ant-design/pro-table';
import { history, useActivate } from 'umi';
import { PlusOutlined } from '@ant-design/icons';
import type { ParamsType } from '@ant-design/pro-provider';

import { debtList, debtEdit, debtRepayAdd } from '@/services/keep/debt';
import TableForm from './components/TableForm';
import KeepAliveWrapper from '@/components/KeepAliveWrapper';
import dayjs from 'dayjs';
import weekday from 'dayjs/plugin/weekday';
import localData from 'dayjs/plugin/localeData';

import { Button, message } from 'antd';
import ModalPage from './components/Modal';

dayjs.extend(weekday);
dayjs.extend(localData);
dayjs.locale('en');
dayjs.locale('vi');

const TableList: React.FC<ParamsType> = () => {
  const [openModal, setOpenModal] = useState(false);
  const [debt, setDebt] = useState<any>(null);
  const actionRef = useRef<ActionType>();
  const onEditDebt = async (val?: any) => {
    console.log(val);
    val.createTime = dayjs(val.createTime).format('YYYY-MM-DD');
    const repayParam = {
      createTime: val.createTime,
      amount: val.amount,
      name: val.name,
      debtId: debt.id,
    };
    const debtParam = {
      ...debt,
      remain_amount: parseInt(debt.remain_amount) - parseInt(val.amount),
    };
    console.log(debtParam);
    await debtRepayAdd({ ...repayParam });
    await debtEdit({ ...debtParam });
    message.success('repay success');
    setOpenModal(false);
    actionRef.current?.reload();
  };
  const getListData = async (params: ParamsType) => {
    const res = await debtList({ ...params });
    res.data.data = res.data;
    return res.data;
  };
  const editDebt = (val: any) => {
    if (val.remain_amount <= 0) {
      message.error('remain_amount is not enough');
      return;
    }
    setOpenModal(true);
    setDebt(val);
  };
  const onPushSlimmingEdit = (val?: any) => {
    if (val) {
      history.push(`/life/debt/detail?id=${val.id}`);
    } else {
      history.push(`/life/debt/detail`);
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
    {
      title: '操作',
      dataIndex: 'option',
      valueType: 'option',
      width: 150,
      fixed: 'right',
      align: 'right',
      render: (_, r) => {
        return (
          <>
            <a onClick={() => history.push(`/life/debt/detail?id=${r.id}`)}>查看</a>
            <a onClick={() => editDebt(r)} className="ml">
              repay
            </a>
            <a onClick={() => history.push(`/life/debt/repay?id=${r.id}`)} className="ml">
              repay-record
            </a>
          </>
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
      <ModalPage
        visible={openModal}
        onClose={() => setOpenModal(false)}
        onOk={(val: any) => onEditDebt(val)}
      />
    </PageContainer>
  );
};

export default KeepAliveWrapper(TableList);
