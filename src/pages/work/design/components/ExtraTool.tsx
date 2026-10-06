import type { FC } from 'react';
import { useState } from 'react';
import { Button, Drawer } from 'antd';

const ExtraTool: FC = () => {
  const [visible, setVisible] = useState(false);
  const onClose = () => {
    setVisible(false);
  };
  const onShow = () => {
    setVisible(true);
  };
  const renderSection = (content: string) => {
    return <p style={{ paddingLeft: '18px' }}>{content}</p>;
  };
  return (
    <>
      <Button type="link" onClick={onShow}>
        需要上传哪些文件
      </Button>
      <Drawer
        title="装修相关文件上传说明"
        placement="right"
        width="540"
        closable={false}
        onClose={onClose}
        visible={visible}
      >
        <div>
          <div>
            <p>1. 门店原始照片：</p>
            {renderSection('⑴远景照：施工门店正面占照片整体面积50%')}
            {renderSection('⑵近景照：施工门店正面占照片整体面积80%（包含门店正前方的马路）')}
            {renderSection(
              '⑶侧面照：拍照位置与门头成45度，能看到门头全部和对面来车的方向（2张不同方向拍摄）',
            )}
            {renderSection('⑷含中策轮胎的工位照')}
            {renderSection('⑸可见室内墙面结构的照片')}
          </div>
          <p>2. 门店平面图照片</p>
          <p>3. 门头设计稿尺寸图照片</p>
          <p>4. 正面效果图含尺寸照片</p>
          <p>5. 预算表</p>
          <p>6. 物料申请表</p>
          <p>7. 编号申请表</p>
        </div>
      </Drawer>
    </>
  );
};
export default ExtraTool;
