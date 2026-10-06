import React from 'react';
import { KeepAlive } from 'umi';

const KeepAliveWrapper = (Component: React.FC) => {
  return (props: any) => (
    <KeepAlive>
      <Component {...props} />
    </KeepAlive>
  );
};

export default KeepAliveWrapper;
