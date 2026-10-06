import React, { useState, useRef } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import type { ProColumns, ActionType } from '@ant-design/pro-table';
import ProTable from '@ant-design/pro-table';
import { history, useActivate } from 'umi';
import { Button, message } from 'antd';
import { PoweroffOutlined } from '@ant-design/icons';
import type { DesignDataItem } from './data';
import type { ParamsType } from '@ant-design/pro-provider';

import { getClockIn, donClockIn, getWantClock } from '@/services/topic';
import TableForm from './components/TableForm';
import KeepAliveWrapper from '@/components/KeepAliveWrapper';
import dayjs from 'dayjs';
import weekday from 'dayjs/plugin/weekday';
import localeData from 'dayjs/plugin/localeData';

dayjs.extend(weekday);
dayjs.extend(localeData);
dayjs.locale('en');
dayjs.locale('vi');
const TableList: React.FC<ParamsType> = () => {
  const [hadClockIn, setHadClockIn] = useState(false);
  const getListData = async (params: ParamsType) => {
    const res = await getClockIn({ ...params });
    res.data.data = res.data;
    return res.data;
  };
  const nowDate = dayjs(new Date()).format('YYYY-MM-DD HH:MM:ss');
  const getWantClockAjax = async () => {
    getWantClock({ beginDate: dayjs(new Date()).format('YYYY-MM-DD') }).then((res) => {
      console.log(res);
      if (
        res.data &&
        dayjs(res.data.beginDate).format('YYYY-MM-DD') === dayjs(new Date()).format('YYYY-MM-DD')
      ) {
        setHadClockIn(true);
      }
      console.log(res);
    });
  };
  const actionRef = useRef<ActionType>();
  // 获取搜索条件选择
  const [formParams, setFormParams] = useState({});
  const onClockIn = () => {
    donClockIn({ name: 'start', beginDate: nowDate }).then(() => {
      message.success('clock in success');
      getWantClockAjax();
      actionRef.current?.reload();
    });
  };
  const columns: ProColumns<DesignDataItem>[] = [
    {
      title: '业务员通过时间',
      dataIndex: 'beginDate',
      width: 150,
      render: (_, r) => <span>{r.beginDate}</span>,
    },
    {
      title: '装修标准',
      dataIndex: 'decorationStandardName',
      render: (_, { decorationStandardName }) => <span>{decorationStandardName ?? '-'}</span>,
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
          <a onClick={() => history.push(`/work/design/detail?id=${r.id}`)}>
            {status === 3 || status === 4 ? '查看' : '处理'}
          </a>
        );
      },
    },
  ];
  useActivate(() => {
    actionRef.current?.reload();
  });
  React.useEffect(() => {
    getWantClockAjax();
  }, []);
  return (
    <PageContainer
      extra={
        <Button
          type="primary"
          disabled={hadClockIn}
          icon={<PoweroffOutlined />}
          onClick={() => onClockIn()}
        />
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
      <ProTable<DesignDataItem>
        headerTitle="装修申请列表"
        actionRef={actionRef}
        params={formParams}
        rowKey="id"
        search={false}
        request={getListData}
        columns={columns}
        rowSelection={false}
        scroll={{ x: 1300 }}
      />
    </PageContainer>
  );
};
export default KeepAliveWrapper(TableList);
