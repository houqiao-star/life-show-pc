import React from 'react';
import { QueryFilter, ProFormText, ProFormSelect } from '@ant-design/pro-form';
import { areaTypeList } from '../data.d';

export type TableFormProps = {
  onFinish?: (param: { title: string; size: string; current: string }) => void;
  onReset?: (tabName?: string) => void;
};
const TableForm: React.FC<TableFormProps> = (props: TableFormProps) => {
  const onFinish = (values: any) => {
    props.onFinish?.(values);
  };
  return (
    <QueryFilter
      labelWidth={120}
      className="tableForm"
      defaultCollapsed
      onFinish={async (values) => {
        onFinish(values);
      }}
      onReset={async (values: any) => {
        props.onReset?.(values);
      }}
    >
      <ProFormText name="name" label="name" placeholder=" please input text" />
      <ProFormSelect options={areaTypeList} name="area" label="area" />
    </QueryFilter>
  );
};
export default TableForm;
