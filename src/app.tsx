// 运行时配置

/**
 * 提供全局初始状态,挂载在 useModel('@@initialState') 上,供 Layout 展示用户信息、
 * 权限(access.ts)做初始化。此处为静态数据源项目,固定返回站点作者名。
 * 更多信息见文档:https://umijs.org/docs/api/runtime-config#getinitialstate
 * @returns 全局初始状态对象。
 */
export async function getInitialState(): Promise<{ name: string }> {
  return { name: 'leirong' };
}

/**
 * ProLayout 布局配置(顶部导航、隐藏国际化、去掉右上角区域)。
 * @returns 传给 @ant-design/pro-components Layout 的配置对象。
 */
export const layout = () => {
  return {
    logo: 'https://img.alicdn.com/tfs/TB1YHEpwUT1gK0jSZFhXXaAtVXa-28-27.svg',
    menu: {
      locale: false,
    },
    layout: 'top',
    rightRender: null,
  };
};

/**
 * 全局 request 配置。`dataField: 'data'` 让 useRequest/useModel 自动取响应体的
 * `data` 字段作为数据,因此各 service 里可直接用 `res.data`。
 * @returns 传给 @umijs/max request 的配置对象。
 */
export const request = () => {
  return {
    dataField: 'data',
  };
};
