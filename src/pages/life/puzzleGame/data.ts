type listType = {
  label: string;
  key: number | string;
  disabled: boolean;
  children?: string;
};
const list = [
  {
    label: `freeThrow`,
    key: '0',
    disabled: false,
    // children: `Content of tab ${0}`,
  },
  {
    label: `threePoints`,
    key: '1',
    disabled: false,
    // children: `Content of tab ${1}`,
  },
  {
    label: `hook`,
    key: '2',
    disabled: false,
  },
];

export { list, listType };
