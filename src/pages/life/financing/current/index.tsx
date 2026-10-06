import React, { useEffect, useRef } from 'react';
// 引入echarts库
import * as echarts from 'echarts';
import { getCurrent, getLevel, addCurrent } from '@/services/finance';
import { Button } from 'antd';
import ModalItem from './components/ModalItem';
import { PlusOutlined } from '@ant-design/icons';

const Test: React.FC = () => {
  const chartRef = useRef(null);
  const chartLevelRef = useRef(null);
  const [isShow, setIsShow] = React.useState(false);
  const initChart = () => {
    getCurrent({}).then((res: any) => {
      const chart = echarts.init(chartRef.current);
      chart.setOption({
        title: {
          text: res.data.end.date,
        },
        tooltip: {},
        legend: {
          data: ['year-mannual-interet-rate'],
        },
        xAxis: {
          data: res.data.end.name,
        },
        yAxis: {},
        series: [
          {
            name: 'year-mannual-interet-rate',
            type: 'bar',
            data: res.data.end.annual_interet_rate,
          },
        ],
      });
    });
  };
  const initLevelChart = () => {
    getLevel({}).then((res: any) => {
      const chart = echarts.init(chartLevelRef.current);
      chart.setOption({
        title: {
          text: res.data.what,
        },
        tooltip: {},
        legend: {
          data: ['year-mannual-interet-rate'],
        },
        xAxis: {
          data: res.data.name,
        },
        yAxis: {},
        series: [
          {
            name: 'level-go',
            type: 'line',
            data: res.data.level_num,
            areaStyle: {},
          },
        ],
      });
    });
  };
  const onAdd = (p: any) => {
    addCurrent(p).then(() => {
      setIsShow(false);
      initLevelChart();
    });
  };
  useEffect(() => {
    initChart();
    initLevelChart();
  }, []);
  return (
    <div className="mt">
      <div id="main" ref={chartRef} style={{ width: '600px', height: '400px' }}>
        {' '}
      </div>
      <div>
        <div>
          <Button
            style={{ float: 'right' }}
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setIsShow(true)}
          >
            add
          </Button>
        </div>
        <div id="main1" ref={chartLevelRef} style={{ width: '600px', height: '400px' }}>
          {' '}
        </div>
      </div>
      <ModalItem visible={isShow} onCancel={() => setIsShow(false)} onOk={(item) => onAdd(item)} />
    </div>
  );
};
export default Test;
