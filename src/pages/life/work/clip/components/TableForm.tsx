import React from 'react';
import { QueryFilter, ProFormText, ProFormSelect } from '@ant-design/pro-form';

type typeed = {
  label: string;
  value: string | number;
};
const typeList: typeed[] = [
  {
    label: '信用债基',
    value: 1,
  },
  {
    label: '利率债基',
    value: 2,
  },
];

const Test: React.FC = () => {
  return (
    <QueryFilter className="tableForm" labelWidth={120}>
      <ProFormText name="Name" label="基金名称" />
      <ProFormSelect name="type" label="基金类型" options={typeList}></ProFormSelect>
    </QueryFilter>
  );
};
export default Test;
