import React from 'react';
import { Card, Timeline, Image } from 'antd';

const CardStyle = {
  marginTop: '20px',
};
const stepStyle = {
  display: 'flex',
  justifyContent: 'space-between',
};
const Page: React.FC = (props: any) => {
  const { step, foodImg } = props.info;
  return (
    <Card style={CardStyle} title="做法">
      <Timeline>
        {(step || []).map((item: any) => (
          <Timeline.Item>
            <div style={stepStyle}>
              <div>{item}</div>
              <div>
                <Image
                  alt="example"
                  width={60}
                  height={60}
                  src={foodImg || 'https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png'}
                />
              </div>
            </div>
          </Timeline.Item>
        ))}
      </Timeline>
    </Card>
  );
};
const nextjsConnect = function (Component: React.FC): React.FC<any> {
  const ComponentWrapper = function (props: any): JSX.Element {
    return <Component {...props} />;
  };
  return ComponentWrapper;
};
export default nextjsConnect(Page);
