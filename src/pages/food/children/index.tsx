import React, { useEffect } from 'react';
import { Card, Button, Tooltip, message } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import list from './data/hourse';
import type { listType } from './data.d.ts';
import DetailModal from './components/DetailModal';
import EditModal from './components/EditModal';
import { PageContainer } from '@ant-design/pro-layout';
import { getChildrenDish, addChildrenDish, editChildrenDish } from '@/services/banquet/hourse';
import { history } from 'umi';

const { Meta } = Card;
const onJoinDetail = (item: listType) => {
  history.push(`/food/hourse/detail?id=${item.id}&name=${item.name}`);
};
const listStyle = {
  display: 'flex',
  flexWrap: 'wrap',
};
type listItem = {
  name: string;
  desc: string;
  vip?: string;
};
const Test: React.FC = () => {
  const [isshow, setIsshow] = React.useState(false);
  const [detail] = React.useState({});
  const [listed, setListed] = React.useState<any[]>([]);
  const [isShowEdit, setIsShowEdit] = React.useState(false);
  const [info, setInfo] = React.useState({
    name: '',
  });
  const getData = () => {
    getChildrenDish({ size: 1000, current: 1 }).then((res: any) => {
      list[0].list = (res.data.records || []).filter((item: any) => item.type === 'breakfast');
      list[1].list = (res.data.records || []).filter((item: any) => item.type === 'lunch');
      list[2].list = (res.data.records || []).filter((item: any) => item.type === 'dinner');
      setListed([...list]);
    });
  };
  useEffect(() => {
    getData();
  }, []);
  const onOpenEditModal = () => {
    setIsShowEdit(true);
    setInfo({ name: '' });
  };
  const onOpenModal = (e: any, item: listItem) => {
    e.stopPropagation();
    setIsShowEdit(true);
    setInfo(item);
  };
  const onHide = () => {
    setIsshow(false);
  };
  const onHideEdit = () => {
    setIsShowEdit(false);
  };
  const onToAdd = (row: any) => {
    console.log(row);
    const param: any = {
      name: row.name,
      detail: row.detail,
      desc: row.desc,
      step: row.step,
      materials: row.materials,
      type: row.type,
    };
    // & 新增
    if (row.id) {
      param.id = row.id;
      editChildrenDish(param).then(() => {
        message.success('修改成功');
        getData();
        // actionRef.current?.reload();
      });
    } else {
      addChildrenDish(param).then(() => {
        getData();
        message.success('新增成功');
      });
    }
  };
  return (
    <PageContainer
      header={{
        title: '页面标题',
        breadcrumb: {},
      }}
      extra={
        <Button
          onClick={() => {
            onOpenEditModal();
          }}
        >
          新增
        </Button>
      }
    >
      <div>
        {listed.map((todo: any) => (
          <Card title={todo.title} key={todo.id} extra={<a>{todo.list.length}</a>}>
            <div style={listStyle}>
              {todo.list.map((item: any) => (
                <Card
                  hoverable
                  key={item.id}
                  style={{ width: 300, marginRight: '20px', marginTop: '20px' }}
                >
                  <div
                    onClick={() => {
                      onJoinDetail(item);
                    }}
                  >
                    <Meta title={item.name} description={item.desc} />
                    <Tooltip title="秘密">
                      <Button
                        className="ptr"
                        type="primary"
                        shape="circle"
                        icon={<SearchOutlined />}
                        onClick={(e) => {
                          onOpenModal(e, item);
                        }}
                      ></Button>
                    </Tooltip>
                  </div>
                </Card>
              ))}
            </div>
          </Card>
        ))}
        {isShowEdit ? (
          <EditModal
            isShow={isShowEdit}
            info={info}
            onHideEdit={onHideEdit}
            onSetParent={onToAdd}
          ></EditModal>
        ) : null}
        {isshow ? <DetailModal isShow={isshow} item={detail} onHide={onHide}></DetailModal> : null}
      </div>
    </PageContainer>
  );
};
export default Test;
