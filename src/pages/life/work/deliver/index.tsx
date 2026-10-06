import React, { useState, useRef } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import type { ProColumns, ActionType } from '@ant-design/pro-table';
import ProTable, { TableDropdown } from '@ant-design/pro-table';
import list from './data/index';
import { connect } from 'umi';
import { Descriptions, message, Button } from 'antd';
import TableForm from './components/TableForm';
import EditModal from './components//EditModal';
import { delever, addDelever, deleteDelever, editDelever } from '@/services/income/delever';
import { preNextAdd } from './data/b';
import dayjs from 'dayjs';
import weekday from 'dayjs/plugin/weekday';
import localeData from 'dayjs/plugin/localeData';

dayjs.extend(weekday);
dayjs.extend(localeData);
dayjs.locale('en');
dayjs.locale('vi');
type itemType = {
  id: string;
};
const Test: React.FC = (props: any) => {
  const { thisYear } = props;
  const actionRef = useRef<ActionType>();
  const toDoAdd = (row: any) => {
    const param: any = {
      name: row.name,
      money: row.money,
      date: dayjs(row.date).format('YYYY-MM-DD'),
      acount: row.acount,
      toWhere: row.toWhere,
    };
    // & 新增
    if (row.id) {
      param.id = row.id;
      editDelever(param).then(() => {
        message.success('修改成功');
        actionRef.current?.reload();
      });
    } else {
      addDelever(param).then(() => {
        message.success('新增成功');
        actionRef.current?.reload();
      });
    }
  };
  const [total, setTotal] = useState(0);
  const [thisYearTotal, setThisYearTotal] = useState(0);
  const [show, setShow] = useState(false);
  const [info, setInfo] = useState<any>({
    name: '',
    money: '',
    date: dayjs(),
    acount: '15558134905',
    toWhere: 'constructionbank',
  });
  const getListData: any = async (p: any) => {
    // & 列表 请求
    return new Promise((resolve) => {
      delever({ ...p }).then((res: any) => {
        setTotal(preNextAdd(res.data, 'money', false));
        setThisYearTotal(preNextAdd(res.data, 'money', true));
        return resolve({ ...res.data, data: res.data || list });
      });
    });
  };
  const onEdit = (val: any, action: any) => {
    setShow(true);
    setInfo({
      id: action.id,
      name: action.name,
      money: action.money,
      date: dayjs(action.date),
      acount: action.acount,
      toWhere: action.toWhere,
    });
  };
  const onAdd = () => {
    setInfo({
      name: 'knight',
      money: '',
      date: dayjs(),
      acount: '15558134905',
      toWhere: 'constructionbank',
    });
    setShow(true);
  };
  const onView = () => {
    setShow(true);
  };
  const onSelectSome = (val: any, action: any) => {
    console.log(action);
    // & 删除
    deleteDelever({ id: val.id }).then(() => {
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
      title: 'name',
      dataIndex: 'name',
    },
    {
      title: 'mny',
      dataIndex: 'money',
    },
    {
      title: 'date',
      dataIndex: 'date',
    },
    {
      title: 'acount',
      dataIndex: 'acount',
    },
    {
      title: 'toWhere',
      dataIndex: 'toWhere',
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
          <Descriptions.Item label="target">
            <a>{20 * (5 * 12 * 28)}</a>
          </Descriptions.Item>
          <Descriptions.Item label="amount of money">{total.toFixed(2)}</Descriptions.Item>
          <Descriptions.Item label="this year target">
            <a>400</a>
          </Descriptions.Item>
          <Descriptions.Item label="this year amount of money">
            {thisYear}: {thisYearTotal.toFixed(2)}
          </Descriptions.Item>
          <Descriptions.Item label="create time">2024-09-9</Descriptions.Item>
          <Descriptions.Item label="document of remark">
            {Number(thisYearTotal.toFixed(2)) > 400 ? 'true' : 'false'}
          </Descriptions.Item>
        </Descriptions>
      }
      header={{
        title: '页面标题',
        breadcrumb: {},
      }}
      extra={<Button onClick={() => onAdd()}>add</Button>}
      className="mt"
      fixedHeader
    >
      <TableForm></TableForm>
      <ProTable<itemType>
        headerTitle="列表"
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
export default connect(({ hello }: any) => ({ thisYear: hello.thisYear }))(Test);
