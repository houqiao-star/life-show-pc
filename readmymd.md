## ui 框架

- antd

## 添加路由

- route.ts 里面注册
- menu.ts 加对用导航
- html 文件必须是 tsx

## 创建页面

- export default React.FC = () => {return ()} 还必须声明一个变量返回，直接那样不行
- 实现双向绑定要用到，useState 这个方法

## 表格页

- 1.引入布局组件 import { PageContainer } from '@ant-design/pro-layout';
- 2.引入表格组件 import ProTable from '@ant-design/pro-table';

## 判断

- if else 的使用，感觉只能用 { xx && ()}的组合(目前没探索其他法子)

## 循环

- {list.map((item) => (<div>{item}</div>))}

## 组件

- 引用
- import xx form './local' 这样引入，不需要声明
- 直接在页面 xx 就可以使用 （不知道为啥组件名只能大写开头，或报错）

- 子组件取父组件的数据
- props 自己下可直接引用
- 子组件调父组件的方法
- props 自己可直接调用

- 父组件调用子组件的方法

## 生命周期

- useEffect : 相当于 componentDidMount 和 componentDidUpdate，有点类似计算属性； [] : 相当于 componentDidMount 执行一次，用来请求数据； [值]: 相当于把方法与这个值绑定，值发生改变时，就会调用该方法；

## 数据管理

model => 新建一个文件 hello.ts

- import { connect } from umi
- connect(({hello}) => (name: hello.name))(Page)
- 使用 props ==> name 放在页面就能使用了
- hello => state 定义变量 reducers 同步方法 effects 异步方法
