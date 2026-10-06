import React, { useEffect, useState } from 'react';
import type { ConnectProps } from 'umi';
import { cloneDeep } from 'lodash';
import { connect } from 'umi';
import { Modal, message } from 'antd';
import type { ConnectState } from '@/models/connect';
import type { ContractRelationshipType } from '@/models/user';
import styles from './index.less';

export type DistributeDropDownProps = {
  distributes: ContractRelationshipType[];
} & Partial<ConnectProps>;

const waitTime = (time: number = 100) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true);
    }, time);
  });
};

const DistributeDropDown: React.FC<DistributeDropDownProps> = (props) => {
  const { distributes, dispatch } = props;
  const currentDistribute = distributes.find((item) => item.current);
  const [distributeList, setDistributeList] = useState<ContractRelationshipType[]>([]);
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [item, setItem] = useState({ supplierId: '', supplierName: '' });
  // 监听品牌商数据更新
  useEffect(() => {
    setDistributeList(cloneDeep(distributes));
  }, [distributes]);
  const handleOk = async () => {
    if (!item.supplierId) {
      message.error('请选择品牌商');
      return;
    }
    const hide = message.loading('正在修改');
    setConfirmLoading(true);

    try {
      if (dispatch) {
        await dispatch({
          type: 'user/chooseCurContract',
          payload: distributeList.find((d) => d.current),
        });
        await dispatch({
          type: 'user/saveCurrentUserDistributes',
          payload: distributeList,
        });
      }
      await waitTime(1000);
      hide();
      message.success('修改成功');
      setModalVisible(false);
      setConfirmLoading(false);
    } catch (error) {
      hide();
      message.error('修改失败请重试！');
      setConfirmLoading(false);
    }
  };
  const selectItem = async (i: ContractRelationshipType) => {
    setItem(i);
    setDistributeList(
      distributeList.map((d) => {
        d.current = d.supplierId === i.supplierId;
        return d;
      }),
    );
  };
  const handleCancel = () => {
    setModalVisible(false);
  };
  return (
    <>
      <div className={styles.distributeChange}>
        <span className={styles.distributeName}>{currentDistribute?.supplierName}</span>
        {/* <a onClick={() => setModalVisible(true)}>切换品牌商</a> */}
      </div>
      <Modal
        title="请选择品牌商"
        confirmLoading={confirmLoading}
        visible={modalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        {distributeList.map((i) => (
          <p
            key={i.supplierId}
            onClick={() => selectItem(i)}
            className={`${styles.distributeItem} ${i.current ? styles.distributeCurrent : ''}`}
          >
            {i.supplierName}
          </p>
        ))}
      </Modal>
    </>
  );
};

export default connect(({ user }: ConnectState) => ({
  distributes: user.distributes,
}))(DistributeDropDown);
