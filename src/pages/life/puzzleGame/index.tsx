import React, { useState, useRef } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Radio, Button } from 'antd';
import ChinaChess from './chinaChess';
import Cube from './cube';

type ChildType = {
  onSetParent: () => void | undefined;
};
const Test: React.FC = () => {
  const chartRef = useRef<ChildType>();
  const [sportsType, setSportsType] = useState<string>('cube');
  const onChange = (e: any) => {
    console.log('radio checked', e.target.value);
    setSportsType(e.target.value);
  };
  const onAdd = () => {
    chartRef?.current?.onSetParent();
  };
  return (
    <PageContainer className="mt" extra={<Button onClick={() => onAdd()}>add</Button>} fixedHeader>
      <Radio.Group onChange={onChange} value={sportsType} style={{ marginBottom: 8 }}>
        <Radio.Button value="cube">cube</Radio.Button>
        <Radio.Button value="chinaChess">chinaChess</Radio.Button>
      </Radio.Group>
      {sportsType === 'chinaChess' && (
        <div>
          <ChinaChess></ChinaChess>
        </div>
      )}
      {sportsType === 'cube' && <Cube test={sportsType} ref={chartRef}></Cube>}
    </PageContainer>
  );
};

export default Test;
