import React from 'react';
import { Avatar } from 'antd';

export type InfoType = {
  avatar: string;
  name: string;
};
const PageHeaderContent: React.FC<InfoType> = (props) => {
  const { avatar, name } = props;
  return (
    <div className="fleft">
      <Avatar size="large" src={avatar} alt="avatar" className="mr" />
      <h3 className="x-big ml">
        欢迎你，<span className="font-default">{name || '--'}</span>
        ，祝你开心每一天！
      </h3>
    </div>
  );
};
export default PageHeaderContent;
