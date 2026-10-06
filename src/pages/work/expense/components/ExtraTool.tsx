import type { FC } from 'react';
import { useState } from 'react';
import { Button, Drawer } from 'antd';

const ExtraTool: FC<{}> = () => {
  const [visible, setVisible] = useState(false);
  const onClose = () => {
    setVisible(false);
  };
  const onShow = () => {
    setVisible(true);
  };
  return (
    <>
      <Button type="link" onClick={onShow}>
        需要上传哪些文件
      </Button>
      <Drawer
        title="需要上传哪些文件"
        placement="right"
        closable={false}
        onClose={onClose}
        visible={visible}
      >
        <p>1、装修合同一式三份（乙方签字盖章、丙方签字按手印或盖章）</p>
        <p>2、门店平面图</p>
        <p>3、门头设计稿尺寸图</p>
        <p>4、正面效果图含尺寸</p>
        <p>5、预算表</p>
        <p>6、申请流程单(打印)</p>
        <p>7、门店装修完工后客户验收单（客户签字按手印或盖章）</p>
        <p>
          8、装修过程和完工的照片：⑴原始门头照片 ⑵框架照片 ⑶铝塑板照片 ⑷门头干挂完整的正面照片含日期
          ⑸防水照片 ⑹左侧照片 ⑺右侧照片 ⑻ 编号照片 ⑼室内墙面结构的照片（原始）
          ⑽室内墙面结构的照片（装修完工） ⑾室内照片 ⑿ 吧台照片 ⒀ 墙面刷漆、腰线及LOGO照片
          ⒁轮胎架照片 ⒂海报框特写照片 ⒃海报框远景照片 ⒄开门近景照片 ⒅关门正面远景照片
          ⒆关门正面近景照片 ⒇夜景照片
        </p>
      </Drawer>
    </>
  );
};
export default ExtraTool;
