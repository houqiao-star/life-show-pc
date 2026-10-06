import React from 'react';
import { Modal } from 'antd';

export type ExpressProps = {
  isShow: boolean;
  onHide: any;
  item: any;
};
const detail: React.FC<ExpressProps> = (props) => {
  const { isShow, onHide, item } = props;
  return (
    <Modal visible={isShow} onCancel={onHide}>
      <div>{item.vip}</div>
    </Modal>
  );
};
export default detail;
