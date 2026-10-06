import { Card } from 'antd';
import React from 'react';
import type { Dispatch } from 'umi';
import type { ProColumns, ActionType } from '@ant-design/pro-table';
import type { ParamsType } from '@ant-design/pro-provider';
import { PageContainer } from '@ant-design/pro-layout';
import { connect } from 'umi';
import ProTable from '@ant-design/pro-table';
import type { RouteChildrenProps } from 'react-router';
import type { CurrentUser } from '@/models/user';
import type { ConnectState } from '@/models/connect';
import { getLoginLog } from '@/services/login';
import avatar from '@/assets/images/icon-header.png';
import PageHeader from '../components/PageHeader';

type CenterProps = {
  dispatch: Dispatch;
  currentUser: Partial<CurrentUser>;
  name: string;
  phoneNo: string;
} & RouteChildrenProps;

const getListData = async (params: ParamsType) => {
  const res = await getLoginLog({ ...params, platform: 1 });
  res.data.data = (res.data || {}).records || [];
  return res.data;
};
const Center: React.FC<CenterProps> = (props) => {
  const { currentUser, name, phoneNo, nickName, role } = props;
  const actionRef = React.useRef<ActionType>();
  const [tabKey, setTabKey] = React.useState<string>('base');
  const columns: ProColumns[] = [
    { title: '时间', dataIndex: 'date' },
    { title: 'ip', dataIndex: 'ip' },
    { title: '地点', dataIndex: 'area' },
    { title: '系统', dataIndex: 'os' },
  ];
  const onTabChange = (key: string) => {
    setTabKey(key);
  };
  return (
    <PageContainer
      content={<PageHeader avatar={avatar} name={name} />}
      tabList={[
        {
          tab: '基本信息',
          key: 'base',
        },
        {
          tab: '登录日志',
          key: 'log',
        },
      ]}
      activeTabKey={tabKey}
      onTabChange={onTabChange}
    >
      <Card bordered={false}>
        {tabKey === 'base' ? (
          <div>
            <p>
              <span>姓名：</span>
              {name}
            </p>
            <p>
              <span>昵称：</span>
              {nickName}
            </p>
            <p>
              <span>手机：</span>
              {phoneNo}
            </p>
            <p>
              <span>角色：</span>
              {role}
            </p>
          </div>
        ) : (
          <ProTable
            headerTitle="用户列表"
            actionRef={actionRef}
            pagination={{ pageSize: 10, pageSizeOptions: ['10'] }}
            rowKey="id"
            search={false}
            options={false}
            toolBarRender={false}
            request={(params) => getListData(params)}
            columns={columns}
          />
        )}
      </Card>
    </PageContainer>
  );
};

export default connect(({ user, hello }: ConnectState) => ({
  currentUser: user.currentUser,
  name: hello.name,
  phoneNo: hello.phoneNo,
  nickName: hello.nickName,
  role: hello.role,
}))(Center);
