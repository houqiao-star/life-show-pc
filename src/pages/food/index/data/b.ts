const preNextAdd = (list: [], index: string) => {
  let num = 0;
  list.forEach((item: any) => {
    num += Number(item[index]) || 0;
  });
  // & for of 和 for in 会报提示错误
  // for (const item of list) {
  //   num = num + (Number(item[index]) || 0)
  // }
  return num;
};

export { preNextAdd };
