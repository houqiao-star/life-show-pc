## dayjs Antd + TypeError: clone.weekday is not a function

- solve import dayjs from "dayjs"; import weekday from "dayjs/plugin/weekday"; import localeData from "dayjs/plugin/localeData";

  dayjs.extend(weekday); dayjs.extend(localeData); dayjs.locale("en"); dayjs.locale("vi");
