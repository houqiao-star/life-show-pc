import React, { useState } from 'react';
import { Segmented, Avatar } from 'antd';
import CurrentItem from './current';
import Fund from './fund';
import Regular from './regular';
import Share from './share';

const Test: React.FC = () => {
  const [seg, setSeg] = useState('user4');
  return (
    <div>
      <Segmented
        onChange={setSeg}
        value={seg}
        options={[
          {
            label: (
              <div style={{ padding: 4 }}>
                <Avatar style={{ backgroundColor: '#f56a00' }}>C</Avatar>
                <div>curent</div>
              </div>
            ),
            value: 'user1',
          },
          {
            label: (
              <div style={{ padding: 4 }}>
                <Avatar style={{ backgroundColor: '#f56a00' }}>F</Avatar>
                <div>fund</div>
              </div>
            ),
            value: 'user2',
          },
          {
            label: (
              <div style={{ padding: 4 }}>
                <Avatar style={{ backgroundColor: '#f56a00' }}>R</Avatar>
                <div>regular</div>
              </div>
            ),
            value: 'user3',
          },
          {
            label: (
              <div style={{ padding: 4 }}>
                <Avatar style={{ backgroundColor: '#f56a00' }}>S</Avatar>
                <div>share</div>
              </div>
            ),
            value: 'user4',
          },
        ]}
      />
      {seg === 'user1' && <CurrentItem />}
      {seg === 'user2' && <Fund />}
      {seg === 'user3' && <Regular />}
      {seg === 'user4' && <Share />}
    </div>
  );
};
export default Test;
