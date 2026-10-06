import React from 'react';
import FreeThrow from './components/freeThrow';
import TreePoints from './components/threePoints';
import Hook from './components/hook';

const Page: React.FC<{ typedd: string }> = (props: any) => {
  const { typedd } = props;
  return (
    <div>
      {typedd === '0' && <FreeThrow></FreeThrow>}
      {typedd === '1' && <TreePoints></TreePoints>}
      {typedd === '2' && <Hook></Hook>}
    </div>
  );
};

export default Page;
