import React from 'react';
import { Card } from 'antd';

const gridStyle: React.CSSProperties = {
  width: '50%',
  textAlign: 'center',
  display: 'flex',
  justifyContent: 'space-between',
};
const Page: React.FC = (props: any) => {
  console.log(props.info);
  const { materials } = props.info;
  return (
    <Card title="用料">
      {(materials || []).map((item: any) => (
        <Card.Grid style={gridStyle}>{item}</Card.Grid>
      ))}
    </Card>
  );
};
// eslint-disable-next-line func-names
const nextjsConnect = function (Component: React.FC): React.FC<any> {
  // eslint-disable-next-line func-names
  const ComponentWrapper = function (props: any): JSX.Element {
    return <Component {...props} />;
  };
  return ComponentWrapper;
};
export default nextjsConnect(Page);
