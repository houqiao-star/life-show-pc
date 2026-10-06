import React, { useState, useEffect } from 'react';
import {
  Card,
  Progress,
  List,
  Tag,
  Button,
  Modal,
  Form,
  Input,
  InputNumber,
  DatePicker,
  message,
  Spin,
  Popconfirm,
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  DeleteOutlined,
} from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-layout';
import {
  freedomList,
  freedomAdd,
  freedomEdit,
  freedomDelete,
  freedomDetail,
} from '@/services/keep/freedom';
import moment from 'moment';

interface SavingGoal {
  id: string;
  year: number;
  title: string;
  targetAmount: number;
  currentAmount: number;
  description?: string;
  completed: boolean | string;
  completedDate?: string;
}

const SavingGoalsList: React.FC = () => {
  const [goals, setGoals] = useState<SavingGoal[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingGoal, setEditingGoal] = useState<SavingGoal | null>(null);
  const [form] = Form.useForm();

  // 加载目标列表
  const loadGoals = async () => {
    setLoading(true);
    try {
      const response = await freedomList({});
      if (response.success) {
        setGoals(response.data.records || []);
      } else {
        message.error(response.message || '加载目标列表失败');
      }
    } catch (error) {
      message.error('加载目标列表失败');
      console.error('Load goals error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGoals();
  }, []);

  const handleAddGoal = () => {
    setEditingGoal(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditGoal = (goal: SavingGoal) => {
    setEditingGoal(goal);
    form.setFieldsValue({
      ...goal,
      year: moment().year(goal.year),
    });
    setIsModalVisible(true);
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();
      const goalData = {
        id: editingGoal?.id,
        year: values.year.year(),
        title: values.title,
        targetAmount: values.targetAmount,
        currentAmount: values.currentAmount || 0,
        description: values.description,
        completed: values.currentAmount >= values.targetAmount,
        completedDate:
          values.currentAmount >= values.targetAmount ? moment().format('YYYY-MM-DD') : undefined,
      };

      setLoading(true);
      let response;

      if (editingGoal) {
        response = await freedomEdit(goalData);
      } else {
        response = await freedomAdd(goalData);
      }

      if (response.success) {
        message.success(editingGoal ? '目标更新成功！' : '目标添加成功！');
        setIsModalVisible(false);
        form.resetFields();
        loadGoals(); // 重新加载列表
      } else {
        message.error(response.message || '操作失败');
      }
    } catch (error) {
      message.error('操作失败');
      console.error('Save goal error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleModalCancel = () => {
    setIsModalVisible(false);
    form.resetFields();
  };

  // 删除目标
  const handleDeleteGoal = async (goalId: string) => {
    try {
      setLoading(true);
      const response = await freedomDelete({ id: goalId });
      if (response.success) {
        message.success('目标删除成功！');
        loadGoals(); // 重新加载列表
      } else {
        message.error(response.message || '删除失败');
      }
    } catch (error) {
      message.error('删除失败');
      console.error('Delete goal error:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateGoalProgress = async (goalId: string, newAmount: number) => {
    try {
      const goal = goals.find((g) => g.id === goalId);
      if (!goal) return;

      const completed = newAmount >= goal.targetAmount;
      const updatedGoal = {
        ...goal,
        currentAmount: newAmount,
        completed,
        completedDate:
          completed && !goal.completed ? moment().format('YYYY-MM-DD') : goal.completedDate,
      };

      setLoading(true);
      const response = await freedomEdit(updatedGoal);
      if (response.success) {
        message.success('进度更新成功！');
        loadGoals(); // 重新加载列表
      } else {
        message.error(response.message || '更新失败');
      }
    } catch (error) {
      message.error('更新失败');
      console.error('Update progress error:', error);
    } finally {
      setLoading(false);
    }
  };

  const getProgressColor = (percentage: number, completed: boolean) => {
    if (completed) return '#52c41a';
    if (percentage >= 80) return '#faad14';
    if (percentage >= 50) return '#1890ff';
    return '#f5222d';
  };

  const formatCurrency = (amount: number) => {
    return `¥${amount.toLocaleString()}`;
  };

  const groupedGoals = goals.reduce((acc, goal) => {
    if (!acc[goal.year]) {
      acc[goal.year] = [];
    }
    acc[goal.year].push(goal);
    return acc;
  }, {} as Record<number, SavingGoal[]>);

  return (
    <PageContainer
      title="目标管理"
      subTitle="追踪你的财务目标，实现财务自由"
      extra={[
        <Button
          key="add"
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleAddGoal}
          loading={loading}
        >
          添加目标
        </Button>,
      ]}
    >
      <Spin spinning={loading}>
        {Object.keys(groupedGoals)
          .sort((a, b) => Number(b) - Number(a))
          .map((year) => (
            <Card
              key={year}
              title={`${year}年度目标`}
              style={{ marginBottom: 16 }}
              headStyle={{ backgroundColor: '#fafafa' }}
            >
              <List
                dataSource={groupedGoals[Number(year)]}
                renderItem={(goal) => {
                  const percentage = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
                  return (
                    <List.Item
                      actions={[
                        <Button
                          key="edit"
                          type="text"
                          icon={<EditOutlined />}
                          onClick={() => handleEditGoal(goal)}
                          disabled={loading}
                        >
                          编辑
                        </Button>,
                        <Popconfirm
                          key="delete"
                          title="确定要删除这个目标吗？"
                          onConfirm={() => handleDeleteGoal(goal.id)}
                          okText="确定"
                          cancelText="取消"
                        >
                          <Button type="text" danger icon={<DeleteOutlined />} disabled={loading}>
                            删除
                          </Button>
                        </Popconfirm>,
                      ]}
                    >
                      <List.Item.Meta
                        avatar={
                          goal.completed ? (
                            <CheckCircleOutlined style={{ fontSize: 24, color: '#52c41a' }} />
                          ) : (
                            <ClockCircleOutlined style={{ fontSize: 24, color: '#faad14' }} />
                          )
                        }
                        title={
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <span>{goal.title}</span>
                            {goal.completed && (
                              <Tag color="success" icon={<CheckCircleOutlined />}>
                                已完成
                              </Tag>
                            )}
                          </div>
                        }
                        description={
                          <div>
                            <div style={{ marginBottom: 8 }}>{goal.description}</div>
                            <div style={{ marginBottom: 8 }}>
                              <span style={{ fontWeight: 'bold' }}>
                                {formatCurrency(goal.currentAmount)}
                              </span>
                              <span style={{ color: '#666', margin: '0 8px' }}>/</span>
                              <span>{formatCurrency(goal.targetAmount)}</span>
                            </div>
                            <Progress
                              percent={Number(percentage.toFixed(1))}
                              strokeColor={getProgressColor(percentage, goal.completed)}
                              status={goal.completed ? 'success' : 'active'}
                              showInfo={true}
                              format={(percent) => `${percent}%`}
                            />
                            {goal.completed && goal.completedDate && (
                              <div style={{ marginTop: 8, color: '#52c41a', fontSize: '12px' }}>
                                完成时间: {goal.completedDate}
                              </div>
                            )}
                          </div>
                        }
                      />
                    </List.Item>
                  );
                }}
              />
            </Card>
          ))}

        <Modal
          title={editingGoal ? '编辑存钱目标' : '添加存钱目标'}
          open={isModalVisible}
          onOk={handleModalOk}
          onCancel={handleModalCancel}
          width={600}
          confirmLoading={loading}
        >
          <Form
            form={form}
            layout="vertical"
            initialValues={{
              year: moment(),
              currentAmount: 0,
            }}
          >
            <Form.Item
              name="title"
              label="目标名称"
              rules={[{ required: true, message: '请输入目标名称' }]}
            >
              <Input placeholder="例如：紧急备用金、旅行基金等" />
            </Form.Item>

            <Form.Item
              name="year"
              label="目标年份"
              rules={[{ required: true, message: '请选择目标年份' }]}
            >
              <DatePicker picker="year" style={{ width: '100%' }} />
            </Form.Item>

            <Form.Item
              name="targetAmount"
              label="目标金额"
              rules={[{ required: true, message: '请输入目标金额' }]}
            >
              <InputNumber
                style={{ width: '100%' }}
                placeholder="请输入目标金额"
                formatter={(value) => `¥ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                parser={(value) => value!.replace(/¥\s?|(,*)/g, '')}
                min={0}
              />
            </Form.Item>

            <Form.Item
              name="currentAmount"
              label="当前金额"
              rules={[{ required: true, message: '请输入当前金额' }]}
            >
              <InputNumber
                style={{ width: '100%' }}
                placeholder="请输入当前已存金额"
                formatter={(value) => `¥ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                parser={(value) => value!.replace(/¥\s?|(,*)/g, '')}
                min={0}
              />
            </Form.Item>

            <Form.Item name="description" label="目标描述">
              <Input.TextArea rows={3} placeholder="描述这个存钱目标的用途和意义" />
            </Form.Item>
          </Form>
        </Modal>
      </Spin>
    </PageContainer>
  );
};

export default SavingGoalsList;
