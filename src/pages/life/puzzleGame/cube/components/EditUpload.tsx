import React from 'react';
import { Modal, Form, Upload, Image } from 'antd';
import type { UploadProps } from 'antd';
import { PlusOutlined, LoadingOutlined } from '@ant-design/icons';
import { API_PREFIX } from '@/utils/api';

const FormItem = Form.Item;
export type modalType = {
  isShowed: boolean;
  onHandleHide: () => void;
};
const getBase64 = (img: any, callback: (url: string) => void) => {
  const reader = new FileReader();
  reader.addEventListener('load', () => callback(reader.result as string));
  reader.readAsDataURL(img);
};
const Compoment: React.FC = (props: any) => {
  // const [value, setParents] = useState()
  const [loading, setLoading] = React.useState(false);
  const { isShowed, info, onHandleHide, setParent } = props;
  const [form] = Form.useForm();
  // const [fileList, setFileList] = React.useState()
  const [previewImage, setPreviewImage] = React.useState('');
  const sendOkInfo = () => {
    const p = { ...form.getFieldsValue() };
    if (info.id) p.id = info.id;
    setParent(p);
    onHandleHide();
  };
  const hide = () => {
    onHandleHide();
  };
  const onValuesChange = (val: any) => {
    console.log(val);
  };
  const handlePreview = async (file: any) => {
    if (!file.url && !file.preview) {
      getBase64(file.originFileObj, (url) => {
        setPreviewImage(url);
      });
    }

    setPreviewImage(file.url || (file.preview as string));
    // setPreviewOpen(true);
  };
  const handleChange: UploadProps['onChange'] = (infos) => {
    if (infos.file.status === 'uploading') {
      setLoading(true);
      return;
    }
    if (infos.file.status === 'done') {
      // Get this url from response in real world.
      getBase64(infos.file.originFileObj, (url) => {
        setLoading(false);
        setPreviewImage(url);
      });
    }
  };
  const handleCubeChange = () => {};
  const beforeUploadCube = () => {};
  return (
    <Modal title="详情" visible={isShowed} onOk={sendOkInfo} onCancel={hide}>
      <Form form={form} onValuesChange={onValuesChange} initialValues={info} name="image">
        <FormItem label="test" name="image">
          <Upload
            showUploadList={false}
            name="image"
            action={`${API_PREFIX}/upload_test`}
            onPreview={handlePreview}
            onChange={handleChange}
          >
            <button style={{ border: 0, background: 'none' }} type="button">
              {loading ? <LoadingOutlined /> : <PlusOutlined />}
              <div style={{ marginTop: 8 }}>Upload</div>
            </button>
          </Upload>
          <Image src={previewImage} />
        </FormItem>
        <FormItem label="list" name="list">
          <Upload
            showUploadList={false}
            name="image"
            action={`${API_PREFIX}/upload_cube`}
            onChange={handleCubeChange}
            beforeUpload={beforeUploadCube}
          />
        </FormItem>
      </Form>
    </Modal>
  );
};

export default Compoment;
