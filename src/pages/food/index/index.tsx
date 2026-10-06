import React, { useState, useRef } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import type { ProColumns, ActionType } from '@ant-design/pro-table';
import ProTable, { TableDropdown } from '@ant-design/pro-table';
import list from './data/index';
import { Button, Descriptions, message } from 'antd';
import TableForm from './components/TableForm';
import EditModal from './components//EditModal';
import { getFood, editFood, addFood, deleteFood } from '@/services/banquet/food';
import { preNextAdd } from './data/b';

type itemType = {
  id: string;
};
const Test: React.FC = () => {
  const actionRef = useRef<ActionType>();
  const toDoAdd = (action: any) => {
    const param: any = {
      name: action.name,
      fry_cooked_time: action.fry_cooked_time,
      boil_cooked_time: action.boil_cooked_time,
      steam_cooked_time: action.steam_cooked_time,
      fried_cooked_time: action.fried_cooked_time,
      roast_cooked_time: action.roast_cooked_time,
      pressure_cooked_time: action.pressure_cooked_time,
      remark: action.reamrk,
    };
    // & 新增
    if (action.id) {
      param.id = action.id;
      editFood(param).then(() => {
        message.success('修改成功');
        actionRef.current?.reload();
      });
    } else {
      addFood(param).then(() => {
        message.success('新增成功');
        actionRef.current?.reload();
      });
    }
  };
  const [total, setTotal] = useState(0);
  const [show, setShow] = useState(false);
  const [info, setInfo] = useState<any>({
    name: '',
    fry_cooked_time: '',
    boil_cooked_time: '',
    steam_cooked_time: '',
    fried_cooked_time: '',
    roast_cooked_time: '',
    pressure_cooked_time: '',
    remark: '',
  });
  const getListData: any = async (p: any) => {
    // & 列表 请求
    return new Promise((resolve) => {
      getFood({ ...p }).then((res: any) => {
        setTotal(preNextAdd(res.data.records, 'money'));
        return resolve({ ...res.data, data: res.data.records || list });
      });
    });
  };
  const onEdit = (val: any, action: any) => {
    setShow(true);
    setInfo({
      id: action.id,
      name: action.name,
      fry_cooked_time: action.fry_cooked_time,
      boil_cooked_time: action.boil_cooked_time,
      steam_cooked_time: action.steam_cooked_time,
      fried_cooked_time: action.fried_cooked_time,
      roast_cooked_time: action.roast_cooked_time,
      pressure_cooked_time: action.pressure_cooked_time,
      remark: action.remark,
    });
  };
  const onAdd = () => {
    setShow(true);
    setInfo({
      name: '',
      fry_cooked_time: '',
      boil_cooked_time: '',
      steam_cooked_time: '',
      fried_cooked_time: '',
      roast_cooked_time: '',
      pressure_cooked_time: '',
      remark: '',
    });
  };
  const onView = () => {
    setShow(true);
  };
  const onSelectSome = (val: any, action: any) => {
    console.log(action);
    // & 删除
    deleteFood({ id: val.id }).then(() => {
      message.success('删除成功');
      actionRef.current?.reload();
    });
  };
  const columns: ProColumns<itemType>[] = [
    {
      title: '序号',
      dataIndex: 'id',
    },
    {
      title: '名称',
      dataIndex: 'name',
    },
    {
      title: '炒(时间)min',
      dataIndex: 'fry_cooked_time',
    },
    {
      title: '煮(时间)min',
      dataIndex: 'boil_cooked_time',
    },
    {
      title: '蒸(时间)min',
      dataIndex: 'steam_cooked_time',
    },
    {
      title: '油炸(时间)min',
      dataIndex: 'fried_cooked_time',
    },
    {
      title: '烤(时间)min',
      dataIndex: 'roast_cooked_time',
    },
    {
      title: '高压锅(时间)min',
      dataIndex: 'pressure_cooked_time',
    },
    {
      title: '备注',
      dataIndex: 'remark',
    },
    {
      title: '操作',
      valueType: 'option',
      key: 'option',
      render: (text, record) => [
        <a
          key="editable"
          onClick={() => {
            onEdit(text, record);
          }}
        >
          编辑
        </a>,
        <a
          target="_blank"
          onClick={() => {
            onView();
          }}
          rel="noopener noreferrer"
          key="view"
        >
          查看
        </a>,
        <TableDropdown
          key="actionGroup"
          onSelect={() => onSelectSome(record, text)}
          menus={[
            { key: 'copy', name: '复制' },
            { key: 'delete', name: '删除' },
          ]}
        />,
      ],
    },
  ];
  return (
    <PageContainer
      content={
        <Descriptions column={2} style={{ marginBlockEnd: -16 }}>
          <Descriptions.Item label="total">{total.toFixed(2)}</Descriptions.Item>
        </Descriptions>
      }
      header={{
        title: 'title',
        breadcrumb: {},
      }}
      extra={<Button onClick={() => onAdd()}>add</Button>}
      className="mt"
      fixedHeader
    >
      <TableForm></TableForm>
      <ProTable<itemType>
        headerTitle="list"
        rowKey="id"
        columns={columns}
        actionRef={actionRef}
        request={getListData}
        pagination={{
          pageSize: 10000,
          onChange: (page) => console.log(page),
        }}
        search={false}
      ></ProTable>
      {show ? (
        <EditModal
          isShowed={show}
          info={info}
          setParent={toDoAdd}
          onHandleHide={() => setShow(false)}
        ></EditModal>
      ) : (
        ''
      )}
    </PageContainer>
  );
};
export default Test;
