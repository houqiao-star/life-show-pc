import React, { useEffect } from 'react';
import { Modal, Steps, Empty, Spin } from 'antd';
import { queryExpress } from '@/services/common';
import styles from '@/assets/less/utils.less';

const { Step } = Steps;
export type ExpressProps = {
  isShow: boolean;
  id: string;
  onHandleHide: () => void;
};
export type listType = {
  context: string;
  ftime: string;
  time: string;
};
const getData = (id: string) => {
  return queryExpress(id);
};
const ExpressModal: React.FC<ExpressProps> = (props) => {
  const { isShow, id, onHandleHide } = props;
  const [pageLoading, setPageLoading] = React.useState(true);
  const [imgUrl, setImg] = React.useState('');
  const [list, setList] = React.useState<listType>([]);
  const hide = () => {
    onHandleHide();
  };
  useEffect(() => {
    getData(id)
      .then((res) => {
        const { data } = res.data;
        const imgUrls = `https://zcckj-jingtian.oss-cn-hangzhou.aliyuncs.com/app/logo/express/${res.data.com}.png`;
        setImg(imgUrls);
        setList(data);
        setPageLoading(false);
      })
      .catch(() => {
        setPageLoading(false);
      });
  }, [id]);
  return (
    <Modal title="物流信息" visible={isShow} onOk={hide} onCancel={hide}>
      <div className={styles.scrollModal}>
        <img src={imgUrl} alt="" style={{ marginBottom: '10px' }} />
        <Spin spinning={pageLoading}>
          {list.length ? (
            <Steps progressDot current={0} direction="vertical">
              {list.map((item) => (
                <Step title={item.ftime} description={item.context} key={item.ftime} />
              ))}
            </Steps>
          ) : (
            <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
          )}
        </Spin>
      </div>
    </Modal>
  );
};
export default ExpressModal;
