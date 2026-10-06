import React from 'react';
import { Alert } from 'antd';

type nextRefusalManType = {
  memo: string;
  phase: number;
  phone: string;
  realName: string;
};
type ErrorInfoProps = {
  nextRefusalMan: nextRefusalManType | undefined;
};
const ErrorInfo: React.FC<ErrorInfoProps> = (props) => {
  const { nextRefusalMan } = props;
  return nextRefusalMan ? (
    <Alert
      className="mt mb"
      message={
        <>
          <div className="tc">{nextRefusalMan.realName}</div>
          <div className="tc">驳回原因：{nextRefusalMan.memo}</div>
        </>
      }
      type={'error'}
    />
  ) : null;
};

export default ErrorInfo;
