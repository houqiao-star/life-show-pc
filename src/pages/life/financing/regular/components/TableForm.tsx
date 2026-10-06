import React from 'react';
import { QueryFilter, ProFormText, ProFormSelect } from '@ant-design/pro-form';

type typeed = {
  label: string;
  value: string | number;
};
const typeList: typeed[] = [
  {
    label: '大额存单一年期',
    value: 1,
  },
  {
    label: '普通一年期',
    value: 2,
  },
];

const Test: React.FC = () => {
  return (
    <QueryFilter className="tableForm" labelWidth={120}>
      <ProFormText name="Name" label="银行名称"></ProFormText>
      <ProFormSelect name="type" label="类型" options={typeList}></ProFormSelect>
    </QueryFilter>
  );
};
export default Test;
