import React, { useRef, useState } from 'react';
import { Button, Modal, message } from 'antd';
import type { ActionType, ProColumns } from '@ant-design/pro-table';
import ProTable, { TableDropdown } from '@ant-design/pro-table';
import type { listType } from './data.d.ts';
import EditModal from './components/EditModal';
import { PageContainer } from '@ant-design/pro-layout';
import { getHourse, addHourse, editHourse, deleteHourse } from '@/services/banquet/hourse';
import { history } from 'umi';

const Test: React.FC = () => {
  const actionRef = useRef<ActionType>();
  const [isShowEdit, setIsShowEdit] = useState(false);
  const [info, setInfo] = useState<any>({
    name: '',
    detail: '',
    desc: '',
    type: '',
    materials: [''],
    step: [''],
  });
  const onOpenEditModal = () => {
    setIsShowEdit(true);
    setInfo({
      name: '',
      detail: '',
      desc: '',
      type: '',
      materials: [''],
      step: [''],
    });
  };
  const onHideEdit = () => {
    setIsShowEdit(false);
  };
  const onToAdd = (row: any) => {
    const param: any = {
      name: row.name,
      detail: row.detail,
      desc: row.desc,
      step: row.step,
      materials: row.materials,
      type: row.type,
    };
    if (row.id) {
      param.id = row.id;
      editHourse(param).then(() => {
        message.success('修改成功');
        actionRef.current?.reload();
      });
    } else {
      addHourse(param).then(() => {
        message.success('新增成功');
        actionRef.current?.reload();
      });
    }
  };
  const onEdit = (record: any) => {
    setIsShowEdit(true);
    setInfo({
      id: record.id,
      name: record.name,
      detail: record.detail,
      desc: record.desc,
      type: record.type,
      materials:
        Array.isArray(record.materials) && record.materials.length ? record.materials : [''],
      step: Array.isArray(record.step) && record.step.length ? record.step : [''],
    });
  };
  const onJoinDetail = (item: listType) => {
    history.push(`/food/hourse/detail?id=${item.id}&name=${item.name}`);
  };
  const onDelete = (record: any) => {
    Modal.confirm({
      title: '确认删除？',
      content: record?.name ? `将删除：${record.name}` : undefined,
      onOk: async () => {
        await deleteHourse({ id: record.id });
        message.success('删除成功');
        actionRef.current?.reload();
      },
    });
  };
  const getListData: any = async (p: any) => {
    const { current = 1, pageSize = 10, ...rest } = p || {};
    const res: any = await getHourse({ current, size: pageSize, ...rest });
    return {
      data: res?.data?.records || [],
      total: res?.data?.total || 0,
      success: true,
    };
  };
  const columns: ProColumns<listType>[] = [
    { title: 'ID', dataIndex: 'id', width: 80 },
    { title: '名称', dataIndex: 'name' },
    { title: '类型', dataIndex: 'type', width: 120 },
    { title: '描述', dataIndex: 'desc', ellipsis: true },
    { title: '详情', dataIndex: 'detail', ellipsis: true },
    {
      title: '材料',
      dataIndex: 'materials',
      render: (_, record: any) =>
        Array.isArray(record.materials) ? record.materials.join('、') : record.materials,
      ellipsis: true,
    },
    {
      title: '步骤',
      dataIndex: 'step',
      render: (_, record: any) =>
        Array.isArray(record.step) ? record.step.join(' / ') : record.step,
      ellipsis: true,
    },
    {
      title: '操作',
      valueType: 'option',
      key: 'option',
      render: (_, record: any) => [
        <a key="detail" onClick={() => onJoinDetail(record)}>
          详情
        </a>,
        <a key="edit" onClick={() => onEdit(record)}>
          编辑
        </a>,
        <TableDropdown
          key="actionGroup"
          onSelect={(key) => {
            if (key === 'delete') onDelete(record);
          }}
          menus={[{ key: 'delete', name: '删除' }]}
        />,
      ],
    },
  ];
  return (
    <PageContainer
      header={{
        title: 'hourse',
        breadcrumb: {},
      }}
      extra={
        <Button
          onClick={() => {
            onOpenEditModal();
          }}
        >
          新增
        </Button>
      }
    >
      <ProTable<listType>
        headerTitle="列表"
        rowKey="id"
        columns={columns}
        actionRef={actionRef}
        request={getListData}
        pagination={{
          pageSize: 10,
        }}
        search={false}
      />
      {isShowEdit ? (
        <EditModal isShow={isShowEdit} info={info} onHideEdit={onHideEdit} onSetParent={onToAdd} />
      ) : null}
    </PageContainer>
  );
};
export default Test;
