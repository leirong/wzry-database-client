import { Outlet, useLocation } from '@umijs/max';
import { Fragment } from 'react';

/** 全局根布局:当前仅渲染命中的路由页面(Outlet),作为日后插入公共头尾的占位壳。 */
export default () => {
  return (
    <Fragment>
      <Outlet />
    </Fragment>
  );
};
