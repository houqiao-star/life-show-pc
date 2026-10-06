import React, { useState, useRef } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import type { ProColumns, ActionType } from '@ant-design/pro-table';
import ProTable from '@ant-design/pro-table';
import { history, useActivate } from 'umi';
import { Button, message } from 'antd';
import { PoweroffOutlined, DotChartOutlined, PlusOutlined } from '@ant-design/icons';
import type { DesignDataItem } from './data.d';
import type { ParamsType } from '@ant-design/pro-provider';

import { donClockIn, getWantClock, getTopicList } from '@/services/topic';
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
    const res = await getTopicList({ ...params });
    res.data.data = res.data;
    return res.data;
  };
  const onPushClockInRecord = () => {
    history.push(`/work/design/record`);
  };
  const onPushTopicEdit = (val: any) => {
    if (val) {
      history.push(`/work/design/detail?id=${val.id}`);
    } else {
      history.push(`/work/design/detail`);
    }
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
      title: 'title',
      dataIndex: 'name',
      width: 150,
      render: (_, r) => <span>{r.name}</span>,
    },
    {
      title: 'remark',
      dataIndex: 'remark',
      width: 150,
      render: (_, r) => <span>{r.remark}</span>,
    },
    {
      title: 'editable',
      dataIndex: 'name',
      width: 150,
      render: (_, r) => <span>{r.type}</span>,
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
        <div>
          <Button
            type="primary"
            disabled={hadClockIn}
            icon={<PoweroffOutlined />}
            onClick={() => onClockIn()}
          />
          <Button
            type="primary"
            icon={<DotChartOutlined />}
            className="ml"
            onClick={() => onPushClockInRecord()}
          />
          <Button
            type="primary"
            icon={<PlusOutlined />}
            className="ml"
            onClick={() => onPushTopicEdit()}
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
      <ProTable<DesignDataItem>
        headerTitle="列表"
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
