import React, { useEffect } from 'react';
import {
  QueryFilter,
  ProFormText,
  ProFormDateRangePicker,
  ProFormSelect,
} from '@ant-design/pro-form';
import SelectStore from '@/components/SelectStore';
import type { responseWidthData } from '@/services/response.d';
import { queryStandards } from '@/services/common';
import type { ParamsValType } from '../../data';
import { useDecorationType } from '@/hooks/useDecorationType';

interface DataListValue {
  value: string;
  label: string;
}
export type TableFormProps = {
  onFinish?: (visible: boolean) => void;
  onReset?: (tabName?: string) => void;
};
const status = [
  { label: '全部', value: '0' },
  { label: '处理中', value: '1' },
  { label: '处理中（被驳回）', value: '2' },
  { label: '处理完成', value: '3' },
  { label: '驳回', value: '4' },
];
const TableForm: React.FC<TableFormProps> = (props: TableFormProps) => {
  const [standards, setStandards] = React.useState<DataListValue[]>([]);
  const [val, setVal] = React.useState<ParamsValType>(null);
  const { decorationType } = useDecorationType();
  const getStandards = async () => {
    const res: responseWidthData<{ id: number; standardName: string }[]> = await queryStandards();
    const list: DataListValue[] = (res.data || []).map((item) => {
      return { label: item.standardName, value: `${item.id}` };
    });
    setStandards(list);
  };
  useEffect(() => {
    getStandards();
  }, []);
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
          setVal(params);
        } else {
          props.onFinish?.(values);
          setVal(values);
        }
      }}
      onReset={async (values: any) => {
        props.onReset?.(values);
        setVal(values);
      }}
      className="tableForm"
      defaultCollapsed
    >
      <ProFormDateRangePicker name="dateRange" label="发货时间" />
      <ProFormSelect
        name="decorationContractId"
        label="装修标准"
        placeholder="请选择装修标准"
        options={standards}
      />
      <SelectStore
        name="storeId"
        label="门店"
        phase={110}
        status={val?.status}
        decorationStandard={val?.decorationStandard}
        beginOperateDate={val?.beginOperateDate}
        endOperateDate={val?.endOperateDate}
        distributorName={val?.distributorName}
        placeholder="请输入关键词搜索"
      />
      <ProFormText name="distributorName" label="经销商" />
      <ProFormSelect
        name="status"
        label="报销状态"
        placeholder="请选择报销材料状态"
        options={status}
      />
      <ProFormSelect
        name="decorationTypeId"
        label="装修类型"
        options={decorationType}
        placeholder="请选择"
      />
    </QueryFilter>
  );
};
export default TableForm;
