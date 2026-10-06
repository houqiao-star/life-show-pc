import { useMemo, useState } from 'react';

type Actions = {
  setTrue: () => void;
  setFalse: () => void;
  toggle: (value: boolean | undefined) => void;
};
export const useBoolean = (initState?: boolean): [boolean, Actions] => {
  const [state, setState] = useState(initState || false);
  const actions: Actions = useMemo(() => {
    return {
      setTrue: () => setState(true),
      setFalse: () => setState(false),
      toggle: () => setState(!state),
    };
  }, [state]);
  return [state, actions];
};

export const useModal = <T>(initialState = false, initialData: T) => {
  const [isVisible, { setTrue, setFalse: closeModal }] = useBoolean(initialState);
  const [data, setData] = useState(initialData);
  const openModal = () => {
    setTrue();
    setData(initialData);
  };
  return {
    isVisible,
    openModal,
    closeModal,
    data,
    setData,
  };
};
