import React, { useState } from 'react';
import { Segmented, Avatar } from 'antd';
import ClipItem from './clip';
import Deliver from './deliver';
import Short from './short';
import Driver from './driver';
import Web from './web';
import Other from './other';

const Test: React.FC = () => {
  const [seg, setSeg] = useState('user3');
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
                <div>Clip</div>
              </div>
            ),
            value: 'user1',
          },
          {
            label: (
              <div style={{ padding: 4 }}>
                <Avatar style={{ backgroundColor: '#f56a00' }}>S</Avatar>
                <div>shortVideo</div>
              </div>
            ),
            value: 'user2',
          },
          {
            label: (
              <div style={{ padding: 4 }}>
                <Avatar style={{ backgroundColor: '#f56a00' }}>D</Avatar>
                <div>Deliver</div>
              </div>
            ),
            value: 'user3',
          },
          {
            label: (
              <div style={{ padding: 4 }}>
                <Avatar style={{ backgroundColor: '#f56a00' }}>D</Avatar>
                <div>Driver</div>
              </div>
            ),
            value: 'user4',
          },
          {
            label: (
              <div style={{ padding: 4 }}>
                <Avatar style={{ backgroundColor: '#f56a00' }}>W</Avatar>
                <div>Web</div>
              </div>
            ),
            value: 'user5',
          },
          {
            label: (
              <div style={{ padding: 5 }}>
                <Avatar style={{ backgroundColor: '#f56a00' }}>W</Avatar>
                <div>Other</div>
              </div>
            ),
            value: 'user6',
          },
        ]}
      ></Segmented>
      {seg === 'user1' && <ClipItem></ClipItem>}
      {seg === 'user2' && <Short></Short>}
      {seg === 'user3' && <Deliver></Deliver>}
      {seg === 'user4' && <Driver></Driver>}
      {seg === 'user5' && <Web></Web>}
      {seg === 'user6' && <Other></Other>}
    </div>
  );
};
export default Test;
