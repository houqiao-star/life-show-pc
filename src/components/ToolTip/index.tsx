import React from 'react';
import { Tooltip } from 'antd';

const RenderToolTip: React.FC<{ name: string; width?: number }> = (props) => {
  const { name, width } = props;
  return (
    <Tooltip title={name}>
      <div className="e1" style={{ maxWidth: width + 'px' }}>
        {name}
      </div>
    </Tooltip>
  );
};
export default RenderToolTip;
