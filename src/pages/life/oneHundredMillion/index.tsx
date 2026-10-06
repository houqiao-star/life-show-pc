import React, { useState, useEffect, useCallback } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Card, Form, Input, Button, message, Row, Col, DatePicker, InputNumber } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { Chart, Geom, Axis, Tooltip } from 'bizcharts';
import dayjs from 'dayjs';
import { assetAdd, assetChart, assetList, AssetChartType } from '@/services/keep/oneHundredMillion';

// 资产记录数据类型
interface AssetRecord {
  id: number;
  amount: number;
  recordDate: string;
  description?: string;
  category?: string;
}

interface ChartDataPoint {
  period: string;
  amount: number;
}

interface AssetSummary {
  totalAmount: number;
  recordCount: number;
  averageAmount: number;
  maxAmount: number;
}

const AssetStatistics: React.FC = () => {
  const [form] = Form.useForm();
  const [recordTotal, setRecordTotal] = useState(0);
  const [currentView, setCurrentView] = useState<AssetChartType>('daily');
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [summary, setSummary] = useState<AssetSummary>({
    totalAmount: 0,
    recordCount: 0,
    averageAmount: 0,
    maxAmount: 0,
  });
  const [listLoading, setListLoading] = useState(false);
  const [chartLoading, setChartLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  const fetchAssetRecords = useCallback(async () => {
    setListLoading(true);
    try {
      const response = await assetList({ page: 1, limit: 50 });
      if (response?.success) {
        const total = response.data?.pagination?.total ?? 0;
        setRecordTotal(Number(total) || 0);
      } else {
        message.error(response?.message || '获取资产记录失败');
      }
    } catch (error) {
      console.error('获取资产记录失败:', error);
      message.error('获取资产记录失败');
    } finally {
      setListLoading(false);
    }
  }, []);
  // 在 return 语句之前添加以下函数
  const formatPeriodLabel = (period: string, viewType: AssetChartType): string => {
    switch (viewType) {
      case 'daily':
        // 期望格式: YYYY-MM-DD
        return period;
      case 'weekly':
        // 期望格式: YYYY-WW (第几周)
        return period;
      case 'monthly':
        // 期望格式: YYYY-MM
        return period;
      case 'yearly':
        // 期望格式: YYYY
        return period;
      default:
        return period;
    }
  };

  // 修改 Chart 组件中的 scale 配置
  const resetSummary = useCallback(() => {
    setSummary({
      totalAmount: 0,
      recordCount: 0,
      averageAmount: 0,
      maxAmount: 0,
    });
  }, []);

  const fetchChartData = useCallback(
    async (type: AssetChartType) => {
      setChartLoading(true);
      try {
        const response = await assetChart(type, {});
        if (response?.success) {
          const data = response.data || {};
          const labels: string[] = Array.isArray(data.labels) ? data.labels : [];
          const dataset: any[] = Array.isArray(data.datasets?.[0]?.data)
            ? data.datasets[0].data
            : [];
          const points: ChartDataPoint[] = labels.map((label, index) => ({
            period: label,
            amount: Number(dataset[index]) || 0,
          }));
          setChartData(points);

          const totalAmount = Number(data.summary?.total ?? 0);
          const recordCount = Number(data.summary?.count ?? 0);
          const maxAmount = dataset.reduce(
            (maxValue: number, value: any) => Math.max(maxValue, Number(value) || 0),
            0,
          );
          const averageAmount = recordCount > 0 ? totalAmount / recordCount : 0;

          setSummary({
            totalAmount,
            recordCount,
            averageAmount,
            maxAmount,
          });
        } else {
          message.error(response?.message || '获取图表数据失败');
          setChartData([]);
          resetSummary();
        }
      } catch (error) {
        console.error('获取图表数据失败:', error);
        message.error('获取图表数据失败');
        setChartData([]);
        resetSummary();
      } finally {
        setChartLoading(false);
      }
    },
    [resetSummary],
  );

  useEffect(() => {
    fetchAssetRecords();
  }, [fetchAssetRecords]);

  useEffect(() => {
    fetchChartData(currentView);
  }, [currentView, fetchChartData]);

  const handleAddRecord = async (values: {
    amount: number;
    date: dayjs.Dayjs;
    description?: string;
  }) => {
    setSubmitLoading(true);
    try {
      await assetAdd({
        amount: values.amount,
        description: values.description,
        record_date: values.date ? values.date.format('YYYY-MM-DD') : undefined,
      });

      message.success('资产记录添加成功！');
      form.resetFields();
      form.setFieldsValue({
        date: dayjs(),
      });

      await fetchAssetRecords();
      await fetchChartData(currentView);
    } catch (error: any) {
      console.error('添加资产记录失败:', error);
      message.error(error?.message || '添加资产记录失败');
    } finally {
      setSubmitLoading(false);
    }
  };

  const { totalAmount, recordCount, averageAmount, maxAmount } = summary;
  const displayRecordCount = recordTotal || recordCount;
  const safeTotalAmount = Number.isFinite(totalAmount) ? totalAmount : 0;
  const safeAverageAmount = Number.isFinite(averageAmount) ? averageAmount : 0;
  const safeMaxAmount = Number.isFinite(maxAmount) ? maxAmount : 0;

  return (
    <PageContainer
      header={{
        title: '资产统计',
        subTitle: '每日、每周、每月、每年资产更新统计',
      }}
    >
      <Row gutter={[16, 16]}>
        {/* 添加记录表单 */}
        <Col span={24}>
          <Card title="添加资产记录" size="small">
            <Form
              form={form}
              layout="inline"
              onFinish={handleAddRecord}
              initialValues={{
                date: dayjs(),
              }}
            >
              <Form.Item
                name="amount"
                label="金额"
                rules={[{ required: true, message: '请输入金额' }]}
              >
                <InputNumber
                  placeholder="请输入金额"
                  precision={2}
                  formatter={(value) => `¥ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                  style={{ width: 200 }}
                />
              </Form.Item>
              <Form.Item
                name="date"
                label="日期"
                rules={[{ required: true, message: '请选择日期' }]}
              >
                <DatePicker placeholder="选择日期" />
              </Form.Item>
              <Form.Item name="description" label="备注">
                <Input placeholder="可选备注" style={{ width: 200 }} />
              </Form.Item>
              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  icon={<PlusOutlined />}
                  loading={submitLoading}
                >
                  添加记录
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>

        {/* 统计图表 */}
        <Col span={24}>
          <Card
            title="资产统计图表"
            loading={chartLoading}
            extra={
              <div>
                <Button.Group>
                  <Button
                    type={currentView === 'daily' ? 'primary' : 'default'}
                    onClick={() => setCurrentView('daily')}
                  >
                    按日
                  </Button>
                  <Button
                    type={currentView === 'weekly' ? 'primary' : 'default'}
                    onClick={() => setCurrentView('weekly')}
                  >
                    按周
                  </Button>
                  <Button
                    type={currentView === 'monthly' ? 'primary' : 'default'}
                    onClick={() => setCurrentView('monthly')}
                  >
                    按月
                  </Button>
                  <Button
                    type={currentView === 'yearly' ? 'primary' : 'default'}
                    onClick={() => setCurrentView('yearly')}
                  >
                    按年
                  </Button>
                </Button.Group>
              </div>
            }
          >
            {chartData.length > 0 ? (
              <Chart
                height={400}
                data={chartData}
                scale={{
                  amount: {
                    alias: '金额（元）',
                    formatter: (value: number) => `¥${value.toLocaleString()}`,
                  },
                  period: {
                    alias: '时间周期',
                    formatter: (value: string) => formatPeriodLabel(value, currentView),
                  },
                }}
                forceFit
              >
                <Axis name="period" />
                <Axis name="amount" />
                <Tooltip
                  crosshairs={{
                    type: 'y',
                  }}
                />
                <Geom
                  type="interval"
                  position="period*amount"
                  color="#1890ff"
                  tooltip={[
                    'period*amount',
                    (period, amount) => ({
                      name: '金额',
                      value: `¥${amount.toLocaleString()}`,
                    }),
                  ]}
                />
              </Chart>
            ) : (
              !chartLoading && (
                <div style={{ textAlign: 'center', padding: '50px 0', color: '#999' }}>
                  暂无数据，请先添加资产记录
                </div>
              )
            )}
          </Card>
        </Col>

        {/* 统计摘要 */}
        <Col span={24}>
          <Card title="统计摘要" size="small" loading={chartLoading || listLoading}>
            <Row gutter={16}>
              <Col span={6}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1890ff' }}>
                    ¥{safeTotalAmount.toLocaleString()}
                  </div>
                  <div style={{ color: '#666' }}>总资产</div>
                </div>
              </Col>
              <Col span={6}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#52c41a' }}>
                    {displayRecordCount.toLocaleString()}
                  </div>
                  <div style={{ color: '#666' }}>记录数量</div>
                </div>
              </Col>
              <Col span={6}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#faad14' }}>
                    ¥{safeAverageAmount.toFixed(2)}
                  </div>
                  <div style={{ color: '#666' }}>平均金额</div>
                </div>
              </Col>
              <Col span={6}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f5222d' }}>
                    ¥{safeMaxAmount.toLocaleString()}
                  </div>
                  <div style={{ color: '#666' }}>最大单笔</div>
                </div>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </PageContainer>
  );
};

export default AssetStatistics;
