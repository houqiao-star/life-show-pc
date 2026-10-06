import { useEffect, useState } from 'react';
import { getDecorateTypeList } from '@/services/common';

export const useDecorationType = () => {
  const [decorationType, setDecorationType] = useState<
    {
      label: string;
      value: string;
    }[]
  >([]);

  useEffect(() => {
    getDecorateTypeList().then((res) => {
      const list = res.data.map((item: any) => ({
        label: item.typeName,
        value: item.id,
      }));
      setDecorationType(list);
    });
  }, []);
  return {
    decorationType,
  };
};
