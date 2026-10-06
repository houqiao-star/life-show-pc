import React, { useState, useRef, useEffect } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import type { ProColumns, ActionType } from '@ant-design/pro-table';
import ProTable from '@ant-design/pro-table';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import {
  Button,
  message,
  Modal,
  Form,
  Input,
  InputNumber,
  DatePicker,
  Space,
  Radio,
  Tabs,
  Card,
  Statistic,
  Row,
  Col,
} from 'antd';
import moment from 'moment';
const { TabPane } = Tabs;
import type { ParamsType } from '@ant-design/pro-provider';
import {
  loanList,
  loanAdd,
  loanEdit,
  loanDelete,
  loanDetail,
  loanPlanList,
  loanPlanGenerate,
  loanPlanEdit,
  loanPlanDelete,
  prepaymentPlanList,
  prepaymentPlanAdd,
  prepaymentPlanEdit,
  prepaymentPlanDelete,
  prepaymentCalculate,
  paymentRecordList,
  loanStatistics,
  prepaymentStatistics,
  loanCalculator,
} from '@/services/keep/loan';
import dayjs from 'dayjs';

// 房贷还款计划数据类型
interface LoanPlan {
  id: string;
  period: number; // 期数
  paymentDate: string; // 还款日期
  monthlyPayment: number; // 月供
  principalPayment: number; // 本金
  interestPayment: number; // 利息
  remainingBalance: number; // 剩余本金
  interestRate: number; // 利率
  prepayment?: number; // 提前还款金额
  isPrepaid?: boolean; // 是否提前还款
}

// 提前还款计划
interface PrepaymentPlan {
  id: string;
  period: number; // 提前还款期数
  prepaymentDate: string; // 提前还款日期
  prepaymentAmount: number; // 提前还款金额
  savedInterest: number; // 节省利息
  newMonthlyPayment?: number; // 新月供（如果选择缩短期限）
  reducedMonths?: number; // 减少月数
}

// 贷款基本信息
interface LoanInfo {
  totalAmount: number; // 贷款总额
  loanTerm: number; // 贷款期限（月）
  annualRate: number; // 年利率
  startDate: string; // 开始日期
}

const LoanCalculator: React.FC = () => {
  const [loanPlans, setLoanPlans] = useState<LoanPlan[]>([]);
  const [loanInfo, setLoanInfo] = useState<LoanInfo>({
    totalAmount: 1000000,
    loanTerm: 360,
    annualRate: 4.9,
    startDate: dayjs().format('YYYY-MM-DD'),
  });
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editingRecord, setEditingRecord] = useState<LoanPlan | null>(null);
  const [loanInfoModalVisible, setLoanInfoModalVisible] = useState(false);
  const [prepaymentModalVisible, setPrepaymentModalVisible] = useState(false);
  const [prepaymentPlans, setPrepaymentPlans] = useState<PrepaymentPlan[]>([]);
  const [prepaymentType, setPrepaymentType] = useState<'reduce_term' | 'reduce_payment'>(
    'reduce_term',
  );
  const actionRef = useRef<ActionType>();
  const [form] = Form.useForm();
  const [loanInfoForm] = Form.useForm();
  const [prepaymentForm] = Form.useForm();

  // 初始化加载数据
  useEffect(() => {
    // 获取贷款信息
    const fetchLoanInfo = async () => {
      try {
        const response = await loanDetail({ id: 'default' }); // 假设有一个默认ID
        if (response && response.success && response.data) {
          setLoanInfo({
            ...response.data,
            startDate: response.data.startDate || dayjs().format('YYYY-MM-DD'),
          });
          // 如果有贷款信息，同时获取还款计划
          // fetchLoanPlans(response.data.id);
          // 获取提前还款计划
          // fetchPrepaymentPlans(response.data.id);
        }
      } catch (error) {
        console.error('获取贷款信息失败:', error);
        // 使用默认值
      }
    };

    // 获取还款计划列表
    const fetchLoanPlans = async (loanId: string) => {
      try {
        const response = await loanPlanList({ loanId });
        if (response && response.success && response.data) {
          setLoanPlans(response.data.records || []);
        }
      } catch (error) {
        console.error('获取还款计划失败:', error);
      }
    };

    // 获取提前还款计划列表
    const fetchPrepaymentPlans = async (loanId: string) => {
      try {
        const response = await prepaymentPlanList({ loanId });
        if (response && response.success && response.data) {
          setPrepaymentPlans(response.data.records || []);
        }
      } catch (error) {
        console.error('获取提前还款计划失败:', error);
      }
    };

    fetchLoanInfo();
  }, []);

  // 计算等额本息还款计划
  const calculateLoanPlan = (info: LoanInfo): LoanPlan[] => {
    const { totalAmount, loanTerm, annualRate, startDate } = info;
    const monthlyRate = annualRate / 100 / 12;
    const monthlyPayment =
      (totalAmount * (monthlyRate * Math.pow(1 + monthlyRate, loanTerm))) /
      (Math.pow(1 + monthlyRate, loanTerm) - 1);

    const plans: LoanPlan[] = [];
    let remainingBalance = totalAmount;

    for (let i = 1; i <= loanTerm; i++) {
      const interestPayment = remainingBalance * monthlyRate;
      const principalPayment = monthlyPayment - interestPayment;
      remainingBalance = remainingBalance - principalPayment;

      const paymentDate = dayjs(startDate)
        .add(i - 1, 'month')
        .format('YYYY-MM-DD');

      plans.push({
        id: `${i}`,
        period: i,
        paymentDate,
        monthlyPayment: Math.round(monthlyPayment * 100) / 100,
        principalPayment: Math.round(principalPayment * 100) / 100,
        interestPayment: Math.round(interestPayment * 100) / 100,
        remainingBalance: Math.round(Math.max(0, remainingBalance) * 100) / 100,
        interestRate: annualRate,
      });
    }

    return plans;
  };

  // 生成还款计划
  const generatePlan = async () => {
    try {
      const response = await loanPlanGenerate(loanInfo);
      if (response && response.success) {
        setLoanPlans(response.data || []);
        setPrepaymentPlans([]); // 清空提前还款计划
        message.success('还款计划生成成功！');
      } else {
        message.error(response?.message || '生成还款计划失败');
      }
    } catch (error) {
      console.error('生成还款计划出错:', error);
      message.error('生成还款计划失败');
      // 如果API调用失败，回退到本地计算
      const plans = calculateLoanPlan(loanInfo);
      setLoanPlans(plans);
    }
  };

  // 计算提前还款计划
  const calculatePrepaymentPlan = async (
    prepaymentAmount: number,
    prepaymentPeriod: number,
    type: 'reduce_term' | 'reduce_payment',
  ) => {
    // if (loanPlans.length === 0) {
    //   message.error('请先生成还款计划！');
    //   return;
    // }

    const currentPlan = loanPlans[prepaymentPeriod - 1];
    // if (!currentPlan) {
    //   message.error('选择的期数无效！');
    //   return;
    // }

    const remainingBalance = currentPlan.remainingBalance;
    // if (prepaymentAmount > remainingBalance) {
    //   message.error('提前还款金额不能超过剩余本金！');
    //   return;
    // }

    try {
      // 调用API计算提前还款
      const response = await prepaymentCalculate({
        loanInfo,
        prepaymentAmount,
        prepaymentPeriod,
        prepaymentType: type,
        currentPlan,
      });

      if (response && response.success) {
        return response.data;
      } else {
        message.error(response?.message || '计算提前还款失败');
        return null;
      }
    } catch (error) {
      console.error('计算提前还款出错:', error);
      message.error('计算提前还款失败，使用本地计算');

      // 如果API调用失败，回退到本地计算
      const monthlyRate = loanInfo.annualRate / 100 / 12;
      const remainingTerms = loanInfo.loanTerm - prepaymentPeriod;
      const newBalance = remainingBalance - prepaymentAmount;

      // 计算节省的利息
      let savedInterest = 0;
      let newMonthlyPayment = 0;
      let reducedMonths = 0;

      if (type === 'reduce_term') {
        // 缩短还款期限，月供不变
        const originalMonthlyPayment = currentPlan.monthlyPayment;
        if (newBalance > 0) {
          // 计算新的还款期限
          const newTerms = Math.ceil(
            Math.log(1 + (newBalance * monthlyRate) / originalMonthlyPayment) /
              Math.log(1 + monthlyRate),
          );
          reducedMonths = remainingTerms - newTerms;

          // 计算节省的利息
          const originalTotalInterest = originalMonthlyPayment * remainingTerms - remainingBalance;
          const newTotalInterest = originalMonthlyPayment * newTerms - newBalance;
          savedInterest = originalTotalInterest - newTotalInterest;
        } else {
          // 全部还清
          reducedMonths = remainingTerms;
          savedInterest = currentPlan.monthlyPayment * remainingTerms - remainingBalance;
        }
      } else {
        // 减少月供，期限不变
        if (newBalance > 0) {
          newMonthlyPayment =
            (newBalance * (monthlyRate * Math.pow(1 + monthlyRate, remainingTerms))) /
            (Math.pow(1 + monthlyRate, remainingTerms) - 1);

          // 计算节省的利息
          const originalTotalPayment = currentPlan.monthlyPayment * remainingTerms;
          const newTotalPayment = newMonthlyPayment * remainingTerms;
          savedInterest = originalTotalPayment - newTotalPayment;
        } else {
          // 全部还清
          savedInterest = currentPlan.monthlyPayment * remainingTerms - remainingBalance;
        }
      }

      const prepaymentPlan: PrepaymentPlan = {
        id: `prepay_${prepaymentPeriod}`,
        period: prepaymentPeriod,
        prepaymentDate: currentPlan.paymentDate,
        prepaymentAmount,
        savedInterest: Math.round(savedInterest * 100) / 100,
        newMonthlyPayment:
          newMonthlyPayment > 0 ? Math.round(newMonthlyPayment * 100) / 100 : undefined,
        reducedMonths: reducedMonths > 0 ? reducedMonths : undefined,
      };

      return prepaymentPlan;
    }
  };

  // 添加提前还款计划
  const handleAddPrepayment = async () => {
    try {
      const values = await prepaymentForm.validateFields();
      // const prepaymentPlan = await calculatePrepaymentPlan(
      //   values.prepaymentAmount,
      //   values.prepaymentPeriod,
      //   prepaymentType
      // );

      // if (prepaymentPlan) {
      // 调用API保存提前还款计划
      try {
        const response = await prepaymentPlanAdd({
          loanId: 1,
          paymentAmount: values.prepaymentAmount,
          paymentDate: values.paymentDate || '2025-01-12',
          paymentType: values.paymentType || 'partial', // partial: 部分还款, full: 全额还款
          remainingAfterPayment: values.remainingAfterPayment || 12,
          interestSaved: values.interestSaved || 1,
          termReduced: values.termReduced || 1,
          description: values.description || 1,
        });

        if (response && response.success) {
          // 使用返回的数据，包含后端生成的ID
          const savedPlan = response.data;
          setPrepaymentPlans([...prepaymentPlans, savedPlan]);
          setPrepaymentModalVisible(false);
          prepaymentForm.resetFields();
          message.success('提前还款计划添加成功！');
        } else {
          message.error(response?.message || '保存提前还款计划失败');
        }
      } catch (apiError) {
        console.error('保存提前还款计划出错:', apiError);
        // API调用失败，仍然在前端添加（但没有保存到后端）
        setPrepaymentPlans([...prepaymentPlans]);
        setPrepaymentModalVisible(false);
        prepaymentForm.resetFields();
        message.warning('提前还款计划已在本地添加，但未能保存到服务器');
      }
      // }
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  // 删除提前还款计划
  const handleDeletePrepayment = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个提前还款计划吗？',
      onOk: async () => {
        try {
          // 调用API删除提前还款计划
          const response = await prepaymentPlanDelete({ id });

          if (response && response.success) {
            setPrepaymentPlans(prepaymentPlans.filter((plan) => plan.id !== id));
            message.success('删除成功！');
          } else {
            message.error(response?.message || '删除提前还款计划失败');
          }
        } catch (error) {
          console.error('删除提前还款计划出错:', error);
          // API调用失败，仍然在前端删除
          setPrepaymentPlans(prepaymentPlans.filter((plan) => plan.id !== id));
          message.warning('提前还款计划已在本地删除，但未能从服务器删除');
        }
      },
    });
  };

  // 编辑单条记录
  const handleEdit = (record: LoanPlan) => {
    setEditingRecord(record);
    form.setFieldsValue({
      ...record,
      paymentDate: dayjs(record.paymentDate),
    });
    setEditModalVisible(true);
  };

  // 保存编辑
  const handleSaveEdit = async () => {
    try {
      const values = await form.validateFields();
      const updatedRecord = {
        ...editingRecord!,
        ...values,
        paymentDate: values.paymentDate.format('YYYY-MM-DD'),
      };

      try {
        // 调用API保存编辑
        const response = await loanPlanEdit(updatedRecord);

        if (response && response.success) {
          const newPlans = loanPlans.map((plan) =>
            plan.id === editingRecord!.id ? updatedRecord : plan,
          );

          setLoanPlans(newPlans);
          setEditModalVisible(false);
          setEditingRecord(null);
          message.success('修改成功！');
        } else {
          message.error(response?.message || '保存修改失败');
        }
      } catch (apiError) {
        console.error('保存修改出错:', apiError);
        // API调用失败，仍然在前端更新
        const newPlans = loanPlans.map((plan) =>
          plan.id === editingRecord!.id ? updatedRecord : plan,
        );

        setLoanPlans(newPlans);
        setEditModalVisible(false);
        setEditingRecord(null);
        message.warning('修改已在本地保存，但未能同步到服务器');
      }
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  // 删除记录
  const handleDelete = (record: LoanPlan) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除第${record.period}期的还款记录吗？`,
      onOk: async () => {
        try {
          // 调用API删除记录
          const response = await loanPlanDelete({ id: record.id });

          if (response && response.success) {
            const newPlans = loanPlans.filter((plan) => plan.id !== record.id);
            setLoanPlans(newPlans);
            message.success('删除成功！');
          } else {
            message.error(response?.message || '删除记录失败');
          }
        } catch (error) {
          console.error('删除记录出错:', error);
          // API调用失败，仍然在前端删除
          const newPlans = loanPlans.filter((plan) => plan.id !== record.id);
          setLoanPlans(newPlans);
          message.warning('记录已在本地删除，但未能从服务器删除');
        }
      },
    });
  };

  // 设置贷款信息
  const handleSetLoanInfo = async () => {
    try {
      const values = await loanInfoForm.validateFields();
      const newLoanInfo = {
        ...values,
        startDate: values.startDate.format('YYYY-MM-DD'),
        bankName: 'zs',
        loanAmount: '1890000',
        interestRate: '3',
        monthlyPayment: '2',
        remainingAmount: '1700000',
        loanType: '2',
        endDate: '2055-01-01',
        status: 'active',
        description: '2',
      };

      try {
        // 如果有ID，则调用编辑接口，否则调用添加接口
        let response;
        if (loanInfo.id) {
          response = await loanEdit(newLoanInfo);
        } else {
          response = await loanAdd(newLoanInfo);
        }

        if (response && response.success) {
          // 使用返回的数据，包含后端生成的ID
          const savedLoanInfo = response.data || newLoanInfo;
          setLoanInfo(savedLoanInfo);
          setLoanInfoModalVisible(false);
          message.success('贷款信息保存成功！');
        } else {
          message.error(response?.message || '保存贷款信息失败');
        }
      } catch (apiError) {
        console.error('保存贷款信息出错:', apiError);
        // API调用失败，仍然在前端更新
        setLoanInfo(newLoanInfo);
        setLoanInfoModalVisible(false);
        message.warning('贷款信息已在本地保存，但未能同步到服务器');
      }
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  const columns: ProColumns<LoanPlan>[] = [
    {
      title: '期数',
      dataIndex: 'period',
      width: 80,
      align: 'center',
      render: () => 360,
    },
    {
      title: '还款日期',
      dataIndex: 'paymentDate',
      width: 120,
      align: 'center',
      render: () => 28,
    },
    {
      title: '月供（元）',
      dataIndex: 'monthlyPayment',
      width: 120,
      align: 'right',
      render: (text) => `¥${text?.toLocaleString()}`,
    },
    {
      title: '提前还款（元）',
      dataIndex: 'prepayment',
      width: 120,
      align: 'right',
      render: (text) => (text ? `¥${text?.toLocaleString()}` : '-'),
    },
    {
      title: '本金（元）',
      dataIndex: 'principalPayment',
      width: 120,
      align: 'right',
      render: (text) => `¥${text?.toLocaleString()}`,
    },
    {
      title: '利息（元）',
      dataIndex: 'interestPayment',
      width: 120,
      align: 'right',
      render: (text) => `¥${text?.toLocaleString()}`,
    },
    {
      title: '剩余本金（元）',
      dataIndex: 'remainingAmount',
      width: 140,
      align: 'right',
      render: (text) => `¥${text?.toLocaleString()}`,
    },
    {
      title: '利率（%）',
      dataIndex: 'interestRate',
      width: 100,
      align: 'center',
      render: (text) => `${text}%`,
    },
    {
      title: '操作',
      valueType: 'option',
      width: 120,
      align: 'center',
      render: (_, record) => [
        <Button
          key="edit"
          type="link"
          size="small"
          icon={<EditOutlined />}
          onClick={() => handleEdit(record)}
        >
          编辑
        </Button>,
        <Button
          key="delete"
          type="link"
          size="small"
          danger
          icon={<DeleteOutlined />}
          onClick={() => handleDelete(record)}
        >
          删除
        </Button>,
      ],
    },
  ];

  // 提前还款计划表列定义
  const prepaymentColumns: ProColumns<PrepaymentPlan>[] = [
    {
      title: '期数',
      dataIndex: 'period',
      width: 80,
      align: 'center',
      render: () => 360,
    },
    {
      title: '提前还款日期',
      dataIndex: 'prepaymentDate',
      width: 120,
      align: 'center',
    },
    {
      title: '提前还款金额（元）',
      dataIndex: 'paymentAmount',
      width: 140,
      align: 'right',
      render: (text) => `¥${text?.toLocaleString()}w`,
    },
    {
      title: '节省利息（元）',
      dataIndex: 'interestSaved',
      width: 120,
      align: 'right',
      render: (text) => `¥${text?.toLocaleString()}`,
    },
    {
      title: '新月供（元）',
      dataIndex: 'remainingAfterPayment',
      width: 120,
      align: 'right',
      render: (text) => (text ? `¥${text?.toLocaleString()}` : '-'),
    },
    {
      title: '减少月数',
      dataIndex: 'reducedMonths',
      width: 100,
      align: 'center',
      render: (text) => (text ? `${0}个月` : '-'),
    },
    {
      title: '操作',
      valueType: 'option',
      width: 80,
      align: 'center',
      render: (_, record) => [
        <Button
          key="delete"
          type="link"
          size="small"
          danger
          icon={<DeleteOutlined />}
          onClick={() => handleDeletePrepayment(record.id)}
        >
          删除
        </Button>,
      ],
    },
  ];

  return (
    <PageContainer
      header={{
        title: '',
        subTitle: '',
      }}
    >
      <Tabs defaultActiveKey="2">
        <TabPane tab="还款计划" key="1">
          <ProTable<LoanPlan>
            headerTitle="还款计划列表"
            actionRef={actionRef}
            rowKey="id"
            search={false}
            request={async (params) => {
              try {
                const response = await loanList(params);
                if (response && response.success) {
                  // 确保response.data是数组
                  const data = Array.isArray(response.data.records) ? response.data.records : [];
                  return {
                    data: data,
                    success: true,
                    total: data.total || 0,
                  };
                }
                return {
                  data: loanPlans,
                  success: true,
                  total: loanPlans.length,
                };
              } catch (error) {
                console.error('获取贷款列表失败:', error);
                return {
                  data: loanPlans,
                  success: true,
                  total: loanPlans.length,
                };
              }
            }}
            toolBarRender={() => [
              <Button
                key="loanInfo"
                onClick={() => {
                  loanInfoForm.setFieldsValue({
                    ...loanInfo,
                    startDate: dayjs(loanInfo.startDate),
                  });
                  setLoanInfoModalVisible(true);
                }}
              >
                设置贷款信息
              </Button>,
              <Button key="generate" type="primary" icon={<PlusOutlined />} onClick={generatePlan}>
                生成还款计划
              </Button>,
              <Button
                key="prepayment"
                onClick={() => setPrepaymentModalVisible(true)}
                //  disabled={loanPlans.length === 0}
              >
                添加提前还款
              </Button>,
            ]}
            // 使用request属性从API获取数据，不再需要dataSource
            columns={columns}
            pagination={{
              pageSize: 20,
              showSizeChanger: true,
              showQuickJumper: true,
            }}
            scroll={{ x: 1200 }}
          />
        </TabPane>

        <TabPane tab="提前还款计划" key="2">
          {prepaymentPlans.length > 0 && (
            <Card style={{ marginBottom: 16 }}>
              <Row gutter={16}>
                <Col span={6}>
                  <Statistic
                    title="总提前还款金额"
                    value={prepaymentPlans.reduce((sum, plan) => sum + plan.prepaymentAmount, 0)}
                    formatter={(value) => `¥${value?.toLocaleString()}`}
                  />
                </Col>
                <Col span={6}>
                  <Statistic
                    title="总节省利息"
                    value={prepaymentPlans.reduce((sum, plan) => sum + plan.savedInterest, 0)}
                    formatter={(value) => `¥${value?.toLocaleString()}`}
                  />
                </Col>
                <Col span={6}>
                  <Statistic
                    title="总减少月数"
                    value={prepaymentPlans.reduce(
                      (sum, plan) => sum + (plan.reducedMonths || 0),
                      0,
                    )}
                    suffix="个月"
                  />
                </Col>
                <Col span={6}>
                  <Statistic title="提前还款次数" value={prepaymentPlans.length} suffix="次" />
                </Col>
              </Row>
            </Card>
          )}

          <ProTable<PrepaymentPlan>
            headerTitle="提前还款计划列表"
            rowKey="id"
            search={false}
            request={async (params) => {
              try {
                // 假设loanInfo中有id字段
                const response = await prepaymentPlanList({ ...params, loanId: loanInfo.id });
                if (response && response.success) {
                  // 确保response.data是数组
                  const data = Array.isArray(response.data.records) ? response.data.records : [];
                  return {
                    data: data,
                    success: true,
                    total: data.length || 0,
                  };
                }
                return {
                  data: prepaymentPlans,
                  success: true,
                  total: prepaymentPlans.length,
                };
              } catch (error) {
                console.error('获取提前还款计划列表失败:', error);
                return {
                  data: prepaymentPlans,
                  success: true,
                  total: prepaymentPlans.length,
                };
              }
            }}
            toolBarRender={() => [
              <Button
                key="add"
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => setPrepaymentModalVisible(true)}
              >
                添加提前还款
              </Button>,
            ]}
            // 使用request属性从API获取数据，不再需要dataSource
            columns={prepaymentColumns}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
            }}
            scroll={{ x: 800 }}
          />
        </TabPane>
      </Tabs>

      {/* 编辑记录弹窗 */}
      <Modal
        title="编辑还款记录"
        open={editModalVisible}
        onOk={handleSaveEdit}
        onCancel={() => {
          setEditModalVisible(false);
          setEditingRecord(null);
        }}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="paymentDate"
            label="还款日期"
            rules={[{ required: true, message: '请选择还款日期' }]}
          >
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            name="monthlyPayment"
            label="月供（元）"
            rules={[{ required: true, message: '请输入月供金额' }]}
          >
            <InputNumber
              style={{ width: '100%' }}
              min={0}
              precision={2}
              formatter={(value) => `¥ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              parser={(value) => value!.replace(/¥\s?|(,*)/g, '')}
            />
          </Form.Item>
          <Form.Item
            name="principalPayment"
            label="本金（元）"
            rules={[{ required: true, message: '请输入本金金额' }]}
          >
            <InputNumber
              style={{ width: '100%' }}
              min={0}
              precision={2}
              formatter={(value) => `¥ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              parser={(value) => value!.replace(/¥\s?|(,*)/g, '')}
            />
          </Form.Item>
          <Form.Item
            name="interestPayment"
            label="利息（元）"
            rules={[{ required: true, message: '请输入利息金额' }]}
          >
            <InputNumber
              style={{ width: '100%' }}
              min={0}
              precision={2}
              formatter={(value) => `¥ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              parser={(value) => value!.replace(/¥\s?|(,*)/g, '')}
            />
          </Form.Item>
          <Form.Item
            name="remainingBalance"
            label="剩余本金（元）"
            rules={[{ required: true, message: '请输入剩余本金' }]}
          >
            <InputNumber
              style={{ width: '100%' }}
              min={0}
              precision={2}
              formatter={(value) => `¥ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              parser={(value) => value!.replace(/¥\s?|(,*)/g, '')}
            />
          </Form.Item>
          <Form.Item
            name="interestRate"
            label="利率（%）"
            rules={[{ required: true, message: '请输入利率' }]}
          >
            <InputNumber
              style={{ width: '100%' }}
              min={0}
              max={100}
              precision={2}
              formatter={(value) => `${value}%`}
              parser={(value) => value!.replace('%', '')}
            />
          </Form.Item>
        </Form>
      </Modal>

      {/* 贷款信息设置弹窗 */}
      <Modal
        title="设置贷款信息"
        open={loanInfoModalVisible}
        onOk={handleSetLoanInfo}
        onCancel={() => setLoanInfoModalVisible(false)}
        width={500}
      >
        <Form form={loanInfoForm} layout="vertical">
          <Form.Item
            name="totalAmount"
            label="贷款总额（元）"
            rules={[{ required: true, message: '请输入贷款总额' }]}
          >
            <InputNumber
              style={{ width: '100%' }}
              min={0}
              precision={2}
              formatter={(value) => `¥ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              parser={(value) => value!.replace(/¥\s?|(,*)/g, '')}
            />
          </Form.Item>
          <Form.Item
            name="loanTerm"
            label="贷款期限（月）"
            rules={[{ required: true, message: '请输入贷款期限' }]}
          >
            <InputNumber style={{ width: '100%' }} min={1} max={600} />
          </Form.Item>
          <Form.Item
            name="annualRate"
            label="年利率（%）"
            rules={[{ required: true, message: '请输入年利率' }]}
          >
            <InputNumber
              style={{ width: '100%' }}
              min={0}
              max={100}
              precision={2}
              formatter={(value) => `${value}%`}
              parser={(value) => value!.replace('%', '')}
            />
          </Form.Item>
          <Form.Item
            name="startDate"
            label="开始日期"
            rules={[{ required: true, message: '请选择开始日期' }]}
          >
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>

      {/* 提前还款弹窗 */}
      <Modal
        title="添加提前还款计划"
        open={prepaymentModalVisible}
        onOk={handleAddPrepayment}
        onCancel={() => {
          setPrepaymentModalVisible(false);
          prepaymentForm.resetFields();
        }}
        width={600}
      >
        <Form form={prepaymentForm} layout="vertical">
          <Form.Item
            name="prepaymentPeriod"
            label="提前还款期数"
            rules={[{ required: true, message: '请选择提前还款期数' }]}
          >
            <InputNumber
              style={{ width: '100%' }}
              min={1}
              max={360}
              placeholder="选择在第几期进行提前还款"
            />
          </Form.Item>

          <Form.Item
            name="prepaymentAmount"
            label="提前还款金额（元）"
            rules={[{ required: true, message: '请输入提前还款金额' }]}
          >
            <InputNumber
              style={{ width: '100%' }}
              min={1}
              precision={2}
              formatter={(value) => `¥ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              parser={(value) => value!.replace(/¥\s?|(,*)/g, '')}
              placeholder="输入提前还款金额"
            />
          </Form.Item>

          <Form.Item label="还款方式">
            <Radio.Group value={prepaymentType} onChange={(e) => setPrepaymentType(e.target.value)}>
              <Radio value="reduce_term">缩短还款期限（月供不变）</Radio>
              <Radio value="reduce_payment">减少月供金额（期限不变）</Radio>
            </Radio.Group>
          </Form.Item>

          <div style={{ background: '#f5f5f5', padding: 12, borderRadius: 4 }}>
            <p style={{ margin: 0, color: '#666' }}>
              <strong>说明：</strong>
            </p>
            <p style={{ margin: '8px 0 0 0', color: '#666', fontSize: '12px' }}>
              • 缩短还款期限：保持月供不变，减少还款月数，节省更多利息
              <br />• 减少月供金额：保持还款期限不变，降低每月还款压力
            </p>
          </div>
        </Form>
      </Modal>
    </PageContainer>
  );
};

export default LoanCalculator;
