export type responseWidthData<T> = {
  code: number;
  success: boolean;
  message: string;
  data: T;
  serverTime: string;
};
