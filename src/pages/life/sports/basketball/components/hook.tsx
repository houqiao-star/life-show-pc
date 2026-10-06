import React, { useState, useEffect } from 'react';
import { Timeline } from 'antd';
import { hook } from '@/services/basketball';

const Test: React.FC = () => {
  const [list, setList] = useState([]);
  const getData = () => {
    hook({}).then((res: any) => {
      setList(res.data);
      console.log(res);
    });
  };
  useEffect(() => {
    getData();
  }, []);
  return (
    <div>
      <Timeline mode="alternate">
        {list.map((item: any) => (
          <Timeline.Item>
            {item.shooting}% {item.date}
          </Timeline.Item>
        ))}
      </Timeline>
    </div>
  );
};
export default Test;
