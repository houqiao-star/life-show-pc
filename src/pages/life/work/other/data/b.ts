const preNextAdd = (list: any, index: string, isYear?: boolean) => {
  /*
    @param
    list -- 数据
    index -- 字段下标
    isYear --- 是不是今年
  */
  let num = 0;
  if (isYear) list = (list || []).filter((item: any) => new Date(item.date).getFullYear() > 2024);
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
