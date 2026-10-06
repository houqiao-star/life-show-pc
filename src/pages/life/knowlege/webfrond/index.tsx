import React, { useEffect, useState } from 'react';
import { Button } from 'antd';
// import {  } from '@ant-design/pro-layout';
import { Avatar, Card } from 'antd';
import { CheckCard } from '@ant-design/pro-card';
import { history } from 'umi';
// import list from './data/index';
import { getWebfrond } from '@/services/knowlege';

const Page: React.FC = () => {
  const [list, setList] = useState([]);
  const test = (row?: any) => {
    history.push(`/life/knowlege/detail?id=${row || ''}`);
  };
  const getData = () => {
    getWebfrond({}).then((res: any) => {
      res = (res.data.records || []).map((item: any) => {
        return {
          title: item.name,
          avatar: (
            <Avatar
              size={32}
              shape="square"
              src="https://gw.alipayobjects.com/zos/bmw-prod/ae0adacf-9456-4ed3-b1ab-51e4417d8d0c.svg"
            />
          ),
          description: item.descd,
          value: item.id,
        };
      });
      setList(res);
    });
  };
  useEffect(() => {
    getData();
  }, []);
  return (
    <Card title="list" extra={<Button onClick={() => test()}>add</Button>}>
      <CheckCard.Group options={list} onChange={(val) => test(val)} />
    </Card>
  );
};

export default Page;
