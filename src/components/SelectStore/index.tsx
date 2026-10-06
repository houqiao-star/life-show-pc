import React, { useEffect } from 'react';
import { Spin } from 'antd';
import debounce from 'lodash/debounce';
import { ProFormSelect } from '@ant-design/pro-form';
import { queryStoreList } from '@/services/work';

interface DataListValue {
  label: string;
  value: string;
  desc: string;
}
type SelectStoreFormProps = {
  name: string;
  label: string | boolean;
  phase: number;
  decorationStandard?: string;
  status?: string;
  beginOperateDate?: string;
  endOperateDate?: string;
  distributorName?: string;
  placeholder?: string;
};
type UserType = {
  storeName: string;
  storeId: string;
  storePhone: string;
  storeBossName: string;
};
type LabelType = {
  label: string;
  value: string;
};
type LabelUserType = UserType & LabelType;

const SelectStore: React.FC<SelectStoreFormProps> = (props) => {
  const {
    name,
    label,
    placeholder,
    decorationStandard,
    status,
    beginOperateDate,
    endOperateDate,
    distributorName,
    ...others
  } = props;
  useEffect(() => {
    fetchStoreList('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [fetching, setFetching] = React.useState(false);
  const [options, setOptions] = React.useState<LabelType[]>([]);
  const pstyle = { padding: 0, marginBottom: '4px' };
  const searchSelectProps = {
    filterOption: false,
    labelInValue: false,
    notFoundContent: fetching ? <Spin size="small" /> : '暂无数据。。。',
    onSearch: debounce(fetchStoreList, 500),
    optionItemRender: (item: LabelUserType) => {
      return (
        <div>
          <p style={pstyle}>{item.label}</p>
          <p style={pstyle}>
            {item.storeBossName}: {item.storePhone}
          </p>
        </div>
      );
    },
    options,
  };
  async function fetchStoreList(username: string): Promise<DataListValue[]> {
    setFetching(true);
    return queryStoreList({
      current: 1,
      size: 20,
      phase: props.phase,
      searchWord: username,
      decorationStandard,
      status,
      beginOperateDate,
      endOperateDate,
      distributorName,
    }).then((res) => {
      setFetching(false);
      const arr = res.data.records.map((user: LabelUserType) => ({
        ...user,
        label: `${user.storeName}`,
        value: user.storeId,
      }));
      setOptions(arr);
      return arr;
    });
  }
  return (
    <ProFormSelect.SearchSelect
      name={name}
      label={label}
      placeholder={placeholder}
      mode="singe"
      fieldProps={searchSelectProps}
      {...others}
    />
  );
};

export default SelectStore;
