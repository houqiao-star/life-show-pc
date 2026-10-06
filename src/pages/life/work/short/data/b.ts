const preNextAdd = (list: any, index: string, isYear?: boolean) => {
  let num = 0;
  if (isYear)
    list = (list || []).filter(
      (item: any) => new Date(item.date).getFullYear() === new Date().getFullYear(),
    );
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
