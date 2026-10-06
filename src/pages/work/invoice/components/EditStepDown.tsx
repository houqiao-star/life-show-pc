import { Modal, Checkbox } from 'antd';

export type InfoFormProps = {
  isShow: boolean;
  onHandleHide: () => void;
  onHandleOk: () => void;
  status: any;
};
const optionsWithDisabled = [
  { label: '经销商审核', value: '20', disabled: true },
  { label: '零售顾问审核', value: '25', disabled: true },
  { label: '工厂业务审核', value: '30', disabled: true },
  { label: '装修设计', value: '40', disabled: true },
  { label: '工厂一审', value: '50' },
  { label: '工厂二审', value: '60' },
  { label: '工厂三审', value: '70' },
  { label: '工厂四审', value: '80' },
  { label: '物料清单', value: '90' },
  { label: '物料一审', value: '95' },
  { label: '物料发货', value: '100' },
  { label: '报销材料', value: '110' },
  { label: '工厂业务验收', value: '115' },
  { label: '报销一审', value: '120' },
  { label: '报销二审', value: '130', disabled: true },
  { label: '开具发票', value: '140', disabled: true },
];
let de: string[] = [];
const StepDown: React.FC<InfoFormProps> = (props) => {
  const { isShow, onHandleHide, onHandleOk, status } = props;
  if (status === 'before') {
    de = ['20', '30', '40', '130'];
  } else {
    de = ['20', '30', '40', '130', '140'];
  }
  const [deList, setdeList] = React.useState(de);
  // const [value, setParents] = React.useState();
  // setParents('20')
  // setdefaultValue(['20', '30', '40', '130', '140'])
  const handleOk = () => {
    onHandleOk(deList);
  };
  const handleCancel = () => {
    onHandleHide();
  };
  const onChange = (checkedValues: any) => {
    de = checkedValues;
    setdeList(de);
  };
  return (
    <Modal title="请选择需打印的审核节点" visible={isShow} onOk={handleOk} onCancel={handleCancel}>
      <Checkbox.Group options={optionsWithDisabled} defaultValue={de} onChange={onChange} />
    </Modal>
  );
};
export default StepDown;
