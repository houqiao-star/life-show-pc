import React from 'react';
import { QueryFilter, ProFormText } from '@ant-design/pro-form';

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
      <ProFormText name="title" label="title" placeholder=" please input text"></ProFormText>
    </QueryFilter>
  );
};
export default TableForm;
