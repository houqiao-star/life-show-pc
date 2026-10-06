import React from 'react';
import { Card, Row, Col, Avatar, List } from 'antd';
import { history } from 'umi';
import { getBanquet } from '@/services/banquet/xiao_banquet';

const InDetail = (item: any) => {
  history.push(`/food/banquet/detail?id=${item.id}&name=${item.title}`);
};
const onAdd = () => {
  history.push(`/food/banquet/detail`);
};
const Page: React.FC = () => {
  const [coldData, setColdData] = React.useState([]);
  const [fryData, setFryData] = React.useState([]);
  const [stewedData, setStewedData] = React.useState([]);
  const getData = () => {
    getBanquet({}).then((res: any) => {
      console.log(res.data);
      setColdData((res.data || []).filter((item: any) => item.type === 'cold_dish'));
      setFryData((res.data || []).filter((item: any) => item.type === 'fry_dish'));
      setStewedData((res.data || []).filter((item: any) => item.type === 'stewed_dish'));
    });
  };
  React.useEffect(() => {
    getData();
  }, []);
  return (
    <Card
      title="xiao_banquet"
      extra={<button onClick={() => onAdd()}>More</button>}
      style={{ backgroundColor: '#ececec' }}
    >
      <Row gutter={16}>
        <Col span={8}>
          <Card title="cold_dish" bordered={false}>
            <List
              itemLayout="horizontal"
              dataSource={coldData}
              renderItem={(item: any) => (
                <List.Item
                  actions={[
                    <a key="list-loadmore-more" onClick={() => InDetail(item)}>
                      详情
                    </a>,
                  ]}
                >
                  <List.Item.Meta
                    avatar={<Avatar />}
                    title={<a href="https://ant.design">{item.name}</a>}
                    description={item.desc}
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card title="fry_dish" bordered={false}>
            <List
              itemLayout="horizontal"
              dataSource={fryData}
              renderItem={(item: any) => (
                <List.Item
                  actions={[
                    <a key="list-loadmore-more" onClick={() => InDetail(item)}>
                      详情
                    </a>,
                  ]}
                >
                  <List.Item.Meta
                    avatar={<Avatar />}
                    title={<a href="https://ant.design">{item.name}</a>}
                    description={item.remark}
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card title="stewed_dish" bordered={false}>
            <List
              itemLayout="horizontal"
              dataSource={stewedData}
              renderItem={(item: any) => (
                <List.Item
                  actions={[
                    <a key="list-loadmore-more" onClick={() => InDetail(item)}>
                      详情
                    </a>,
                  ]}
                >
                  <List.Item.Meta
                    avatar={<Avatar />}
                    title={<a href="https://ant.design">{item.name}</a>}
                    description={item.desc}
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </Card>
  );
};
// *展示萧县美食
// ~学习文化知识
// // 这是为啥
// & 大图
// todo
// ^
// ?
export default Page;
