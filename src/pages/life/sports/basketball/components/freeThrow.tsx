import React, { useState, useEffect } from 'react';
import { Timeline } from 'antd';
import { free_throw } from '@/services/basketball';

const Test: React.FC = () => {
  const [list, setList] = useState([]);
  console.log(1);

  const getData = () => {
    free_throw({ size: 2000, current: 1 }).then((res: any) => {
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
