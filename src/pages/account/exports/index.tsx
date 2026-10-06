import React, { useCallback, useMemo, useRef, useState } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { history } from 'umi';
import { Button, message, Modal } from 'antd';
import type { ProColumnType, ActionType } from '@ant-design/pro-table';
import ProTable from '@ant-design/pro-table';
import { deleteExportByIds, getExportList } from '@/services/exports';
import { downloadPrefix } from '@/utils/utils';

type DataType = {
  id: string;
  modifyDate: string;
  operatorName: string;
  downloadTypeName: string;
  status: 'SUCCESS' | 'FAIL' | 'DOWN_LOADING';
  fileUrl: string;
};

const ExportsTable = () => {
  const table = useRef<ActionType>();
  const handleDelete = useCallback((id: string) => {
    Modal.confirm({
      title: '确定删除',
      onOk: () => {
        const params = {
          ids: [id],
        };
        deleteExportByIds(params).then((res) => {
          if (res) {
            message.info('删除成功');
            table.current?.reload();
          }
        });
      },
    });
  }, []);
  const downloadFile = (url: string) => {
    window.location.href = `${downloadPrefix}${url}`;
  };
  const columns: ProColumnType<DataType>[] = useMemo(
    () => [
      { title: '操作时间', dataIndex: 'modifyDate' },
      { title: '操作人', dataIndex: 'operatorName' },
      { title: '下载类型', dataIndex: 'downloadTypeName' },
      {
        title: '状态',
        dataIndex: 'status',
        valueEnum: {
          SUCCESS: { text: '成功' },
          FAIL: { text: '失败' },
          DOWN_LOADING: { text: '加载中' },
        },
      },
      {
        title: '操作',
        width: 250,
        align: 'right',
        render: (h, p) => [
          <Button
            key="0"
            className={'mr'}
            size={'small'}
            type="primary"
            onClick={() => downloadFile(p.fileUrl)}
          >
            导出Excel
          </Button>,
          <Button key="1" size={'small'} type="primary" danger onClick={() => handleDelete(p.id)}>
            删除
          </Button>,
        ],
      },
    ],
    [handleDelete],
  );

  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
  const onSelectChange = (selectedRowKeys: React.Key[]) => {
    setSelectedKeys(selectedRowKeys);
  };
  const handleDeleteAll = (close: () => void) => {
    Modal.confirm({
      title: '确定批量删除所选?',
      onOk: () => {
        const params = {
          ids: selectedKeys as string[],
        };
        deleteExportByIds(params).then((res) => {
          if (res) {
            message.info('批量删除成功');
            close();
            table.current?.reload();
          }
        });
      },
    });
  };

  const getData = (params: Record<string, any>) => {
    return getExportList(params).then((res) => {
      return {
        data: res.data.records,
        success: res.success,
        total: res.data.total,
      };
    });
  };
  return (
    <ProTable<DataType>
      rowKey={'id'}
      actionRef={table}
      rowSelection={{
        onChange: onSelectChange,
      }}
      tableAlertOptionRender={({ onCleanSelected }) => {
        return (
          <Button
            type={'primary'}
            danger
            size={'small'}
            onClick={() => handleDeleteAll(onCleanSelected)}
          >
            批量删除
          </Button>
        );
      }}
      search={false}
      columns={columns}
      request={getData}
    />
  );
};
const ExportsWrapper = () => {
  return (
    <PageContainer
      header={{
        onBack: history.goBack,
      }}
    >
      <ExportsTable />
    </PageContainer>
  );
};

export default ExportsWrapper;
