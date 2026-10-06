import React from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { history } from 'umi';
import { connect } from 'umi';
import { Button } from 'antd';
import Material from '@/components/food/material';
import StepContent from '@/components/food/step';
import { getHourseDetail } from '@/services/banquet/hourse';

type loactionType = {
  query: {
    name: string;
    id: string;
  };
};
type pageType = {
  location: loactionType;
};
const PagDe: React.FC<pageType> = (props) => {
  const { query } = props.location;
  const [info, setInfo] = React.useState({});
  const { location } = props;
  const getDetail = (Id: any) => {
    getHourseDetail({ id: Id }).then((res: any) => {
      setInfo(res.data);
    });
  };
  React.useEffect(() => {
    getDetail(query.id);
  }, [query.id]);
  const title = location.query.name;
  // const info: any = doFood[id];
  return (
    <PageContainer
      header={{
        title: `${title}`,
        extra: [
          <Button key="1" onClick={() => history.goBack()}>
            返回
          </Button>,
        ],
      }}
    >
      <Material info={info}></Material>
      <StepContent info={info}></StepContent>
    </PageContainer>
  );
};
connect((state: any) => {
  return {
    location: state.location,
  };
})(PagDe);
export default PagDe;
