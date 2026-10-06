import type { RadioChangeEvent } from 'antd';
import { Typography } from 'antd';
import { Radio, Space } from 'antd';
import React, { useEffect, useState } from 'react';
import { getShipCompanyList } from '@/services/work';

type CompanyType = {
  id: string;
  companyName: string;
};
type ShipCompanyProps = {
  decorationCompanyId: string;
  distributorId: string;
  deliveryCompanyId: string;
  setDeliveryCompanyId: (value: string) => void;
};
const ShipCompany: React.FC<ShipCompanyProps> = (props) => {
  const { decorationCompanyId, distributorId, setDeliveryCompanyId, deliveryCompanyId } = props;

  const [list, setList] = useState<CompanyType[]>([]);

  useEffect(() => {
    getShipCompanyList({ decorationCompanyId, distributorId }).then((res) => {
      const result = res.data.map((item: any) => {
        return {
          id: item.id,
          companyName: item.companyName,
        };
      });
      setList(result);
    });
  }, [decorationCompanyId, distributorId]);

  const onChange = (e: RadioChangeEvent) => {
    setDeliveryCompanyId(e.target.value);
  };

  return list.length ? (
    <Radio.Group onChange={onChange} value={deliveryCompanyId}>
      <Space direction="vertical">
        {list.map((item) => {
          return (
            <Radio key={item.id} value={item.id}>
              {item.companyName}
            </Radio>
          );
        })}
      </Space>
    </Radio.Group>
  ) : (
    <Typography.Text type="warning">没有符合条件的发货公司，请联系中策后台调整</Typography.Text>
  );
};

export default ShipCompany;
