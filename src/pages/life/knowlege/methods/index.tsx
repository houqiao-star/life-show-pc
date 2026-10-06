import React from 'react';
import { CheckCard } from '@ant-design/pro-card';
import list from './data/index';

const Page: React.FC = () => {
  return (
    <div>
      <CheckCard.Group options={list} />
    </div>
  );
};

export default Page;
