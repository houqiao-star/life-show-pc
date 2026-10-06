/**
 * Ant Design Pro v4 use `@ant-design/pro-layout` to handle Layout.
 *
 * @see You can view component api by: https://github.com/ant-design/ant-design-pro-layout
 */
import type {
  MenuDataItem,
  BasicLayoutProps as ProLayoutProps,
  Settings,
} from '@ant-design/pro-layout';
import ProLayout, { DefaultFooter } from '@ant-design/pro-layout';
import React, { useEffect, useMemo, useRef } from 'react';
import type { Dispatch } from 'umi';
import { Link, useIntl, connect, history } from 'umi';
import { Result, Button } from 'antd';
import Authorized from '@/utils/Authorized';
import RightContent from '@/components/GlobalHeader/RightContent';
import DistributeSelect from '@/components/GlobalHeader/DistributeSelect';
import type { ConnectState } from '@/models/connect';
import { getMatchMenu } from '@umijs/route-utils';
import { cloneDeep } from 'lodash';

const noMatch = (
  <Result
    status={403}
    title="403"
    subTitle="抱歉，当前页面无权限."
    extra={
      <Button type="primary">
        <Link to="/user/login">去登陆</Link>
      </Button>
    }
  />
);
console.log(noMatch);
export type BasicLayoutProps = {
  breadcrumbNameMap: Record<string, MenuDataItem>;
  route: ProLayoutProps['route'] & {
    authority: string[];
  };
  settings: Settings;
  authorityResources: RoutesTreeItem[];
  dispatch: Dispatch;
} & ProLayoutProps;
export type BasicLayoutContext = { [K in 'location']: BasicLayoutProps[K] } & {
  breadcrumbNameMap: Record<string, MenuDataItem>;
};
export type RoutesTreeItem = {
  path: string;
  name: string;
  parent?: string;
  children?: RoutesTreeItem[];
} & MenuDataItem;

const defaultFooterDom = (
  <DefaultFooter copyright={`${new Date().getFullYear()} 侯家大院`} links={false} />
);

const BasicLayout: React.FC<BasicLayoutProps> = (props) => {
  const {
    dispatch,
    children,
    settings,
    authorityResources,
    location = {
      pathname: '/',
    },
  } = props;
  console.log(children);
  const routesTree = cloneDeep(authorityResources) || [];
  const allRoutes = cloneDeep(props.route.routes) || [];
  const flatRoutes =
    allRoutes.reduce((a: MenuDataItem, c: MenuDataItem) => {
      return a.concat(c.children || []);
    }, allRoutes) || [];
  const menuDataRef = useRef<MenuDataItem[]>([]);
  useEffect(() => {
    if (dispatch) {
      dispatch({
        type: 'user/fetchCurrent',
      });
    }
  }, [dispatch]);
  const filterNoAuthRoute = (menuData: MenuDataItem[]) => {
    return menuData;
  };
  const menuDataRender = (menuList: MenuDataItem[]): MenuDataItem[] => {
    const mu = menuList.map((item) => {
      const localItem = {
        ...item,
        children: item.children ? menuDataRender(item.children) : undefined,
      };
      return Authorized.check('', localItem, null) as MenuDataItem;
    });
    return mu;
  };
  const handleMenuCollapse = (payload: boolean): void => {
    if (dispatch) {
      dispatch({
        type: 'global/changeLayoutCollapsed',
        payload,
      });
    }
  }; // get children authority
  const getRouteByPathname = (locationPathname: string) => {
    return flatRoutes.find((item: { path: string }) => item.path === locationPathname);
  };
  // 校验路由权限是否满足当前账号的权限
  const checkoutRoutePermission = (
    routesTreeParams: RoutesTreeItem[],
    locationPathname: string,
  ): boolean => {
    const currentRoute = getRouteByPathname(locationPathname);
    const whiteListRoutes = ['/', '/account/settings', '/account/center', '/account/exports'];
    let isHaveInRoutes = false;
    if (!routesTreeParams) return isHaveInRoutes;
    routesTreeParams.forEach((r) => {
      if (r.children) {
        r.children.forEach((c) => {
          if (c.path === currentRoute?.path) {
            // 有当前路由的权限
            isHaveInRoutes = true;
          } else if (c.path === currentRoute?.parent) {
            // 类似详情页 对应parent路由有权限 该页面有权限
            isHaveInRoutes = true;
          }
        });
      }
    });
    if (whiteListRoutes.findIndex((w) => w === locationPathname) > -1) {
      isHaveInRoutes = true;
    }
    return isHaveInRoutes;
  };
  const authorized = useMemo(() => {
    const mu = getMatchMenu(location.pathname || '/', menuDataRef.current).pop() || {
      authority: undefined,
    };
    if (!checkoutRoutePermission(routesTree, location.pathname || '')) {
      return { authority: 'noAuthRoute' };
    }
    return mu;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, routesTree]);
  const { formatMessage } = useIntl();
  return (
    <>
      <ProLayout
        formatMessage={formatMessage}
        {...props}
        {...settings}
        onCollapse={handleMenuCollapse}
        onMenuHeaderClick={() => history.push('/')}
        menuItemRender={(menuItemProps, defaultDom) => {
          if (
            menuItemProps.isUrl ||
            !menuItemProps.path ||
            location.pathname === menuItemProps.path
          ) {
            return defaultDom;
          }

          return <Link to={menuItemProps.path}>{defaultDom}</Link>;
        }}
        breadcrumbRender={(routers = []) => {
          return [
            {
              path: '/',
              breadcrumbName: '首页',
            },
            ...routers,
          ];
        }}
        itemRender={(route, params, routes, paths) => {
          const first = routes.indexOf(route) === 0;
          return first ? (
            <Link to={paths.join('/')}>{route.breadcrumbName}</Link>
          ) : (
            <span>{route.breadcrumbName}</span>
          );
        }}
        footerRender={() => {
          if (settings.footerRender || settings.footerRender === undefined) {
            return defaultFooterDom;
          }

          return null;
        }}
        menuDataRender={menuDataRender}
        rightContentRender={() => <RightContent />}
        headerContentRender={() => {
          return <DistributeSelect />;
        }}
        postMenuData={(menuData) => {
          const menu = filterNoAuthRoute(menuData as MenuDataItem[]);
          menuDataRef.current = menu || [];
          return menu || [];
        }}
        waterMarkProps={{
          content: '侯家大院',
          fontColor: 'rgba(24,144,255,0.15)',
        }}
      >
        {/* <Authorized authority={authorized!.authority} noMatch={noMatch}>
          {children}
        </Authorized> */}
      </ProLayout>
    </>
  );
};

export default connect(({ global, settings, user }: ConnectState) => ({
  collapsed: global.collapsed,
  authorityResources: user.authorityResources,
  settings,
}))(BasicLayout);
