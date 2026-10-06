import React, { useRef } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import type { ProColumns, ActionType } from '@ant-design/pro-table';
import ProTable from '@ant-design/pro-table';
// import list from './data/index';
import TableForm from './components/TableForm';
import { getFund, addFund, editFund } from '@/services/finance';
import EditModal from './components/EditModal';
import { Button, message } from 'antd';

type itemType = {
  id: string;
};
const getListData: any = async (p: any) => {
  return new Promise((resolve) => {
    getFund({ ...p }).then((res) => {
      return resolve({ data: res.data.records });
    });
  });
};
const Test: React.FC = () => {
  const [isShow, setIsShow] = React.useState(false);
  const [info, setInfo] = React.useState({});
  const actionRef = useRef<ActionType>();
  const onOpenEdit = (row?: any) => {
    setIsShow(true);
    if (row && row.id) {
      setInfo(row);
    }
  };
  const onHide = () => {
    setIsShow(false);
  };
  const onEdit = (row: any) => {
    const param: any = {
      name: row.name,
      number: row.number,
      origin: row.origin,
      type: row.type,
      riskLevel: row.riskLevel,
    };
    if (row.id) {
      param.id = row.id;
      editFund(param).then(() => {
        actionRef.current?.reload();
        message.success('修改成功');
      });
    } else {
      addFund(param).then(() => {
        actionRef.current?.reload();
        message.success('新增成功');
      });
    }
    setIsShow(false);
    console.log(param);
  };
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
    {
      title: '操作',
      render: (text, record) => [
        <a
          key="editable"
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
      <TableForm></TableForm>
      <ProTable<itemType>
        headerTitle="基金列表"
        actionRef={actionRef}
        columns={columns}
        request={getListData}
        search={false}
      ></ProTable>
      {isShow ? (
        <EditModal isShow={isShow} onHide={onHide} setParent={onEdit} info={info}></EditModal>
      ) : null}
    </PageContainer>
  );
};
export default Test;
