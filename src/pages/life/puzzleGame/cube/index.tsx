import React, { useState, forwardRef, useImperativeHandle } from 'react';
import { Divider, Steps } from 'antd';
import EditUpload from './components/EditUpload';

type propsType = {
  test?: any;
  ref?: any;
};

const Page: React.FC<propsType> = (props: propsType, ref) => {
  console.log(props);
  const [current, setCurrent] = useState(0);
  const [isShow, setIsShow] = useState(false);
  const description = 'This is a description.';
  const onChange = (value: number) => {
    console.log('onChange:', current);
    setCurrent(value);
  };
  const setParent = () => {
    setIsShow(true);
  };
  useImperativeHandle(ref, () => {
    return {
      onSetParent: setParent,
    };
  });
  const onHide = () => {
    setIsShow(false);
  };
  return (
    <div className="mt">
      <Steps
        current={current}
        onChange={onChange}
        direction="vertical"
        items={[
          {
            title: 'Step 1',
            description,
          },
          {
            title: 'Step 2',
            description,
          },
          {
            title: 'Step 3',
            description,
          },
        ]}
      />
      <Divider />
      {isShow ? (
        <EditUpload
          isShowed={isShow}
          onHandleHide={() => onHide()}
          setParent={() => setParent()}
        ></EditUpload>
      ) : (
        ''
      )}
    </div>
  );
};
export default forwardRef(Page);
