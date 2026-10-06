import React, { useEffect, useState } from 'react';
import {
  QueryFilter,
  ProFormText,
  ProFormDateRangePicker,
  ProFormSelect,
} from '@ant-design/pro-form';
import type { listParams } from '../data';
import SelectStore from '@/components/SelectStore';
import { queryStandards, queryPhaseStatus } from '@/services/common';
import type { responseWidthData } from '@/services/response';
import type { ParamsValType } from '@/pages/work/data';
import { useDecorationType } from '@/hooks/useDecorationType';

export type TableFormProps = {
  onFinish?: (param: listParams) => void;
  onReset?: (tabName?: string) => void;
};

interface IOption {
  label: string;
  value: number;
}

const TableForm: React.FC<TableFormProps> = (props: TableFormProps) => {
  const [val, setVal] = React.useState<ParamsValType>(null);
  const [decorationStandardList, setDecorationStandardList] = useState<IOption[]>([]);
  const [statusList, setStatusList] = useState<IOption[]>([]);

  const { decorationType } = useDecorationType();
  const getDecorationStandardList = async () => {
    const res: responseWidthData<{ id: number; standardName: string }[]> = await queryStandards();
    const list: IOption[] = (res.data || []).map((item) => {
      return { label: item.standardName, value: item.id };
    });
    list.unshift({ label: '全部', value: -1 });
    setDecorationStandardList(list);
  };

  const getStatusList = async () => {
    const res: responseWidthData<{ desc: string; value: string }[]> = await queryPhaseStatus();
    const list: IOption[] = (res.data || []).map((item) => {
      return { label: item.desc, value: Number(item.value) };
    });
    list.unshift({ label: '全部', value: -1 });
    setStatusList(list);
  };

  useEffect(() => {
    getDecorationStandardList();
    getStatusList();
  }, []);

  return (
    <QueryFilter
      onFinish={async (values) => {
        const [bg, ed] = values.dateRange ?? [];
        const params = {
          ...values,
          decorationContractId:
            values.decorationContractId === -1 ? undefined : values.decorationContractId,
          status: values.status === -1 ? undefined : values.status,
          beginOperateDate: bg ? `${bg} 00:00:00` : undefined,
          endOperateDate: ed ? `${ed} 23:59:59` : undefined,
        };
        delete params.dateRange;
        setVal(params);
        props.onFinish?.(params);
      }}
      onReset={async (values: any) => {
        props.onReset?.(values);
        setVal(values);
      }}
      labelWidth={120}
      className="tableForm"
      defaultCollapsed
    >
      <ProFormDateRangePicker name="dateRange" label="工厂通过时间" />
      <ProFormSelect
        name="decorationContractId"
        label="装修标准"
        placeholder="请选择装修标准"
        options={decorationStandardList}
      />

      <ProFormText name="distributorName" label="经销商" placeholder="请输入经销商名称" />

      <SelectStore
        status={val?.status}
        decorationStandard={val?.decorationStandard}
        beginOperateDate={val?.beginOperateDate}
        endOperateDate={val?.endOperateDate}
        distributorName={val?.distributorName}
        name="storeId"
        phase={90}
        label="门店选择"
        placeholder="请输入关键词搜索"
      />

      <ProFormSelect
        name="status"
        label="物料清单状态"
        placeholder="请选择物料清单状态"
        options={statusList}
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
