import React from 'react';
import { Steps, Modal, Card, message } from 'antd';
import type { FC } from 'react';
import type { DetailInfoType, PhasesItemType } from '@/pages/work/data.d';
import { designStatusMap } from '@/pages/work/data.d';

const { Step } = Steps;
const StepInfo: FC<{ info: DetailInfoType }> = (props) => {
  const { info } = props;
  const current = info.phases.findIndex((item) => item.status === info.phase);
  const statusMap = { 1: 'process', 2: 'process', 3: 'finish', 4: 'error' };
  const [showSign, setShowSign] = React.useState(false);
  const [signImage, setSignImage] = React.useState('');
  const onShowSignImage = (item: PhasesItemType) => {
    // 有签名且未通过审核时显示
    if (item.signImage && item.status === 3) {
      setShowSign(true);
      setSignImage(item.signImage);
    } else {
      message.info('暂无签名');
    }
  };
  return (
    <Card title="审核流程">
      <Modal title={false} visible={showSign} footer={false} onCancel={() => setShowSign(false)}>
        <div style={{ width: '100%', height: '400px' }}>
          <img style={{ width: '100%', height: '100%' }} src={signImage} alt="签名" />
        </div>
      </Modal>
      <div style={{ overflowX: 'scroll' }} className="decorateSteps">
        <Steps current={current}>
          {info.phases.map((item: PhasesItemType) => (
            <Step
              key={item.id}
              style={{ width: '240px', flex: '0 0 240px' }}
              title={item.phaseName}
              status={statusMap[item.status]}
              description={
                item.phase === info.phase && item.phase !== 140 ? (
                  <div>
                    <p style={{ margin: '6px 0' }}>
                      {item.candidates && item.candidates.map((i) => i.realName).join('/')}
                    </p>
                    <p>{designStatusMap[item.status]}</p>
                  </div>
                ) : (
                  <div>
                    <p
                      style={{ margin: '6px 0' }}
                      className="pointer"
                      onClick={() => {
                        onShowSignImage(item);
                      }}
                    >
                      {item.operateName
                        ? `${item.operateName}(${designStatusMap[item.status]})`
                        : '--'}
                    </p>
                    <p style={{ fontSize: '14px' }}>{item.operateDate || '--'}</p>
                  </div>
                )
              }
            />
          ))}
        </Steps>
      </div>
    </Card>
  );
};

export default StepInfo;
