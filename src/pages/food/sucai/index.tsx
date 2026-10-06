import React from 'react';
import { Card, Button } from 'antd';
// import list from './data/chuancai';
import type { listType } from './data.d.ts';
import { history } from 'umi';
import { getSuDish } from '@/services/banquet/sucai';

const { Meta } = Card;
const onJoinDetail = (item: listType) => {
  history.push(`/food/sucai/detail?id=${item.id}&name=${item.name}`);
};

const Test: React.FC = () => {
  const [list, setList] = React.useState([]);
  const getData = () => {
    getSuDish({}).then((res: any) => {
      setList(res.data);
    });
  };
  const onAdd = () => {
    history.push(`/food/sucai/detail`);
  };
  const onEdit = (row: any) => {
    history.push(`/food/sucai/detail?id=${row.id}`);
  };
  React.useEffect(() => {
    getData();
  }, []);
  return (
    <Card
      extra={
        <Button onClick={() => onAdd()} type="default">
          add
        </Button>
      }
    >
      <div className="flexWrap">
        {(list || []).map((item: any) => (
          <Card
            hoverable
            key={item.id}
            style={{ width: 300, marginRight: '20px' }}
            className="mt"
            extra={
              <Button onClick={() => onEdit(item)} type="default">
                edit
              </Button>
            }
          >
            <div
              onClick={() => {
                onJoinDetail(item);
              }}
            >
              <Meta title={item.name} description={'item.desc'} />
            </div>
          </Card>
        ))}
      </div>
    </Card>
  );
};
export default Test;
