import type { FC } from 'react';
import { Descriptions, Image, Card, Collapse, Button, message } from 'antd';
import { DetailInfoType, checkStepMap } from '@/pages/work/data.d';
import styles from '@/assets/less/pages/work/design.less';
// import type { AttachmentFileType } from '@/pages/work/expense/data';
import Clipboard from 'clipboard';

const { Panel } = Collapse;
// type FileListMapType = {
//   designPics: AttachmentFileType[];
//   designFiles: AttachmentFileType[];
//   [key: string]: unknown;
// };
export type operationType = 'design' | 'bill' | 'deliver' | 'expence' | 'invoice';
export type InfoType = {
  info: DetailInfoType;
  // fileListMap: FileListMapType;
  type: operationType;
};
const conCopy = () => {
  const copy = new Clipboard('.copy-btn');
  copy.on('success', () => {
    message.success('复制成功');
    copy.destroy();
  });
  copy.on('error', function () {
    message.error('复制失败');
  });
};
const bailPayStatus = {
  10: '待支付',
  20: '已支付',
};
const DecorateInfo: FC<InfoType> = (props) => {
  const { info } = props;
  return (
    <Card title="门店保证金" style={{ marginTop: '10px' }}>
      {Array.isArray(info.decorationApplyBails) && info.decorationApplyBails.length ? (
        <Descriptions>
          {/* eslint-disable-next-line no-nested-ternary */}
          <Descriptions.Item label="本次装修预计需缴纳保证金共" span={3}>
            {info.bailPaySn ? info.actualBailAmount : info.bailAmount}
          </Descriptions.Item>
          <Descriptions.Item span={3}>
            <div className="flexcenter">
              <div className="red mr flexcenter">{bailPayStatus[info.bailPayStatus || '']}</div>
              {info.bailPaySn ? (
                <>
                  <div id="jxsDomianPrefix">单号：{info.bailPaySn}</div>
                  <Button
                    type="link"
                    data-clipboard-text={info.bailPaySn}
                    className="copy-btn"
                    onClick={() => {
                      conCopy();
                    }}
                    style={{ width: '50px' }}
                    block
                  >
                    复制
                  </Button>
                </>
              ) : (
                ''
              )}
            </div>
          </Descriptions.Item>
        </Descriptions>
      ) : (
        ''
      )}
      {Array.isArray(info.decorationApplyBails) && info.decorationApplyBails.length ? (
        <Collapse>
          {(info.decorationApplyBails || []).map((item: any) => (
            <Panel
              key={item.id}
              header={
                <div>
                  {item.bailStandardName} <span className="red">{item.bailAmount} 元</span>
                  {item.online ? '在线支付' : ''}
                  {item.online === false ? '非在线支付' : ''}
                  {item.online === null ? '' : ''}
                </div>
              }
            >
              <div>
                {item.refundRuleConfigDTO ? (
                  <div>
                    <span className="red mr">可申请退回，政策如下：</span>
                  </div>
                ) : (
                  ''
                )}
                {item.refundRuleConfigDTO ? (
                  <>
                    <div className="">
                      1、{checkStepMap[item.refundRuleConfigDTO.auditPhase]}审核通过后
                      {item.refundRuleConfigDTO.applyIntervalMonth}个月之后
                      {item.refundRuleConfigDTO.targetValidStockIn ? (
                        <span>
                          ，且这
                          {item.refundRuleConfigDTO.applyIntervalMonth}个月的有效入库总数达到
                          {item.refundRuleConfigDTO.targetValidStockIn}
                        </span>
                      ) : (
                        ''
                      )}{' '}
                      。
                    </div>
                    {item.refundRuleConfigDTO.targetValidStockIn ? (
                      <div className="">
                        2、在{item.refundRuleConfigDTO.applyIntervalMonth}个月之后可申请退回
                        {item.refundRuleConfigDTO.refundAmount}元(
                        <span className="red">
                          如有效入库数未达标，则直接扣减{item.refundRuleConfigDTO.refundAmount}元
                        </span>
                        )，{item.refundRuleConfigDTO.applyIntervalMonth * 2}
                        个月后可再次申请退回{item.refundRuleConfigDTO.refundAmount}元(
                        <span className="red">
                          如有效入库数未达标，则直接扣减{item.refundRuleConfigDTO.refundAmount}元
                        </span>
                        )，依次类推，直到所有保证金退完(<span className="red">或扣完</span>)。
                      </div>
                    ) : (
                      ''
                    )}
                    {!item.refundRuleConfigDTO.targetValidStockIn ? (
                      <div className="">
                        2、在{item.refundRuleConfigDTO.applyIntervalMonth}个月之后可申请退回
                        {item.refundRuleConfigDTO.refundAmount}元，如未退完，
                        {item.refundRuleConfigDTO.applyIntervalMonth * 2}
                        个月后可再次申请退回{item.refundRuleConfigDTO.refundAmount}
                        元，依次类推，直到所有保证金退完。
                      </div>
                    ) : (
                      ''
                    )}
                  </>
                ) : (
                  <div className="font-gray"></div>
                )}
              </div>
              <div className={styles.imgWrap}>
                <div>{item.online === false && item.voucherImgUrls ? '相关凭证：' : ''}</div>
                {item.online === false &&
                  item.voucherImgUrls &&
                  item.voucherImgUrls?.split(',').map((todo: any) => (
                    <div className="mr mt">
                      <Image width="80px" height="80px" src={`${todo}`} preview={{ src: todo }} />
                    </div>
                  ))}
              </div>
            </Panel>
          ))}
        </Collapse>
      ) : (
        ''
      )}

      {(Array.isArray(info.decorationApplyBails) && !info.decorationApplyBails.length) ||
      !info.decorationApplyBails ? (
        <div className="font-gray img-row">暂无{info.decorationApplyBails}</div>
      ) : (
        ''
      )}
    </Card>
  );
};

export default DecorateInfo;
