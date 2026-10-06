import React from 'react';
import { QueryFilter, ProFormText, ProFormSelect } from '@ant-design/pro-form';
import { stockType, ownedType } from './data.d';
type TableFormProps = {
  onFinish?: (param: { Name: string; size: string; current: string }) => void;
  onReset?: (tabName?: string) => void;
};
const TableForm: React.FC<TableFormProps> = (props: TableFormProps) => {
  const onFinish = (values: any) => {
    props.onFinish?.(values);
  };
  return (
    <QueryFilter
      className="tableForm"
      labelWidth={120}
      defaultCollapsed={false}
      onFinish={async (values) => {
        onFinish(values);
      }}
      onReset={async (values: any) => {
        props.onReset?.(values);
      }}
    >
      <ProFormText name="Name" label="名称" />
      <ProFormSelect name="type" label="类型" options={stockType} />
      <ProFormSelect name="owned" label="owned" initialValue={'是'} options={ownedType} />
    </QueryFilter>
  );
};
export default TableForm;
