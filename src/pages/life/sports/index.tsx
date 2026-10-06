import React, { useState } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Radio, Tabs } from 'antd';
import { list } from './data';
import Basketball from './basketball';
import PingPong from './pingPong';

const Test: React.FC = () => {
  const [activeKey, setActiveKey] = useState<string>('0');
  const [items] = useState(list);
  const [sportsType, setSportsType] = useState<string>('basketball');
  const onChange = (e: any) => {
    console.log('radio checked', e.target.value);
    setSportsType(e.target.value);
  };
  return (
    <PageContainer className="mt" fixedHeader>
      <Radio.Group onChange={onChange} value={sportsType} style={{ marginBottom: 8 }}>
        <Radio.Button value="basketball">basketball</Radio.Button>
        <Radio.Button value="pingpong">pinpong</Radio.Button>
      </Radio.Group>
      {sportsType === 'basketball' && (
        <div>
          <Tabs
            defaultActiveKey="1"
            activeKey={activeKey}
            onTabClick={setActiveKey}
            items={items}
          />
          <Basketball typedd={activeKey}></Basketball>
        </div>
      )}
      {sportsType === 'pingpong' && <PingPong></PingPong>}
    </PageContainer>
  );
};

export default Test;
