import React, { useEffect } from 'react';
import { QueryFilter, ProFormDateRangePicker, ProFormText } from '@ant-design/pro-form';

export type TableFormProps = {
  onFinish?: (visible: boolean) => void;
  onReset?: (tabName?: string) => void;
};

const TableForm: React.FC<TableFormProps> = (props: TableFormProps) => {
  useEffect(() => {}, []);

  return (
    <QueryFilter
      onFinish={async (values) => {
        if (values.dateRange && values.dateRange.length) {
          const [bg, ed] = values.dateRange;
          const params = {
            ...values,
            beginOperateDate: bg ? `${bg} 00:00:00` : '',
            endOperateDate: ed ? `${ed} 23:59:59` : '',
          };
          delete params.dateRange;
          props.onFinish?.(params);
        } else {
          props.onFinish?.(values);
        }
      }}
      onReset={async (values: any) => {
        props.onReset?.(values);
      }}
      className="tableForm"
      labelWidth={120}
      defaultCollapsed
    >
      <ProFormText name="title" label="搜索" />
      <ProFormDateRangePicker name="dateRange" label="时间" />
    </QueryFilter>
  );
};
export default TableForm;
