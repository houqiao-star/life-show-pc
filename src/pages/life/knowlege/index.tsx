import React, { useState } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Radio } from 'antd';
// import { list } from './data';
import Methods from './methods';
import Webfrond from './webfrond';

const Test: React.FC = () => {
  // const [activeKey, setActiveKey] = useState<string>('1');
  // const [items] = useState(list);
  const [sportsType, setSportsType] = useState<string>('Webfrond');
  const onChange = (e: any) => {
    console.log('radio checked', e.target.value);
    setSportsType(e.target.value);
  };
  return (
    <PageContainer className="mt" fixedHeader>
      <Radio.Group onChange={onChange} value={sportsType} style={{ marginBottom: 8 }}>
        <Radio.Button value="Webfrond">Webfrond</Radio.Button>
        <Radio.Button value="Methods">Methods</Radio.Button>
      </Radio.Group>
      {sportsType === 'Methods' && (
        <div>
          {/* <Tabs
            defaultActiveKey="1"
            activeKey={activeKey}
            onTabClick={setActiveKey}
            items={items}
          />
           */}
          <Methods></Methods>
        </div>
      )}
      {sportsType === 'Webfrond' && <Webfrond></Webfrond>}
    </PageContainer>
  );
};

export default Test;
