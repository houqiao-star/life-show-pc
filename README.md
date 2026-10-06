<h1 align="center">门店装修平台</h1>

## 路由权限校验相关（待完善联调）

- 逻辑待完善。权限菜单接口还未调试
- 权限菜单逻辑在 layout/BasicLayout 内 改成通过 postMenuData 传入方法过滤无权限菜单。
  - 函数 filterNoAuthRoute 通过 routesTree(后台返回的菜单权限)过滤 menuData(所有菜单)内有权限的菜单，实现左侧菜单权限校验
- 路由权限校验，无权限显示 403 页面。
  - 通过 Authorized 组件及传入函数 authorized 配合，修改 Authorized 组件内无权限的判断。
  - 新增参数 `{ authority: 'noAuthRoute' }`, 当传入该参数 Authorized 组件会显示传入组件 noMatch(403)，即下方`return Exception`的返回
  - Authorized/CheckPermissions 内新增逻辑 `if (authority === 'noAuthRoute') return Exception`
  - 主要具体路由权限判断逻辑实现在 checkoutRoutePermission 函数。
- 路由配置要求：config/routes.ts 。菜单权限通过接口实现，而详情相关权限需配置 parent 属性，指定跟随某个父级路由菜单，从而实现详情页的权限。否则需接口（太乙维护）内返回的路由信息包含菜单及详情权限（需求没有）。

## 新增页面流程(主页面，带有左侧菜单)，在 BasicLayout 内渲染

````
- 添加路由
  - 在pages文件夹新增相关页面文件
  - 在config/routes.ts内配置路由信息，类似
    ``` {
        name: 'bill',
        path: '/work/bill',
        component: './work/bill',
      }
    ```
  - name为当前路由名称，根据name在src/locales/zh-CN/menu内添加对应中文名。该过程为中英文切换遗留问题，因项目内不需要中英文切换，英文相关可不配置
  - 如果是新增菜单路由，因为左侧菜单权限通过太乙后台配置，需要太乙内新增相关菜单配置
  - 如果新增路由无需权限就可以访问，可以将路由地址添加到layout/BasicLayout/checkoutRoutePermission方法内的whiteListRoutes数组内
- 接口定义位置
  - 接口定义在services文件夹内
  - 可以主菜单对应一个接口文件，公共接口可放到common.ts(待定)
  - 不在BasicLayout内渲染的页面，类似登录等可自建相关文件
- 数据存储models 类似vuex
  - 项目使用umi框架，在models文件夹内及pages内定义的model.ts可以直接使用，需namespace唯一
- Typescript使用
  - 可以参照别页面使用方式，将数据参数函数等添加类型校验，尽量避免过多any使用
````

## Templates

```
- Dashboard
  - Analytic
  - Monitor
  - Workspace
- Form
  - Basic Form
  - Step Form
  - Advanced From
- List
  - Standard Table
  - Standard List
  - Card List
  - Search List (Project/Applications/Article)
- Profile
  - Simple Profile
  - Advanced Profile
- Account
  - Account Center
  - Account Settings
- Result
  - Success
  - Failed
- Exception
  - 403
  - 404
  - 500
- User
  - Login
  - Register
  - Register Result
```
