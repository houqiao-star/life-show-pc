import React, { useEffect } from 'react';
import {
  QueryFilter,
  ProFormText,
  ProFormDateRangePicker,
  ProFormSelect,
} from '@ant-design/pro-form';
// import { ques } from '../index';
import { queryPhaseStatus, queryStandards } from '@/services/common';
import type { responseWidthData } from '@/services/response.d';
import SelectStore from '@/components/SelectStore';
import type { ParamsValType } from '../../data';
import { useDecorationType } from '@/hooks/useDecorationType';

export type TableFormProps = {
  onFinish?: (visible: boolean) => void;
  onReset?: (tabName?: string) => void;
};
interface DataListValue {
  label: string;
  value: string;
}

const TableForm: React.FC<TableFormProps> = (props: TableFormProps) => {
  const [standards, setStandards] = React.useState<DataListValue[]>([]);
  const [val, setVal] = React.useState<ParamsValType>(null);
  const [phaseStatus, setPhaseStatus] = React.useState<DataListValue[]>([]);
  const { decorationType } = useDecorationType();
  const getStandards = async () => {
    const res: responseWidthData<{ id: number; standardName: string }[]> = await queryStandards();
    const list: DataListValue[] = (res.data || []).map((item) => {
      return { label: item.standardName, value: `${item.id}` };
    });
    setStandards(list);
  };
  const getPhaseStatus = async () => {
    const res: responseWidthData<{ desc: string; value: string }[]> = await queryPhaseStatus();
    const list: DataListValue[] = (res.data || []).map((item) => {
      return { label: item.desc, value: item.value };
    });
    setPhaseStatus(list);
  };
  useEffect(() => {
    getStandards();
    getPhaseStatus();
  }, []);

  return (
    <QueryFilter
      labelWidth={120}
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
      <ProFormDateRangePicker name="dateRange" label={<span>报销二审时间</span>} />
      <ProFormSelect
        name="decorationContractId"
        label="装修标准"
        options={standards}
        placeholder="请选择"
      />
      <ProFormText name="distributorName" label="经销商" />
      <SelectStore
        name="storeId"
        label="门店"
        phase={140}
        status={val?.status}
        decorationStandard={val?.decorationStandard}
        beginOperateDate={val?.beginOperateDate}
        endOperateDate={val?.endOperateDate}
        distributorName={val?.distributorName}
        placeholder="请输入关键词搜索"
      />
      <ProFormSelect
        name="status"
        label="开具发票状态"
        options={phaseStatus}
        placeholder="请选择"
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
