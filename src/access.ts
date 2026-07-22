/**
 * 定义全局权限点(useAccess/Access 消费),按 getInitialState 的初始数据推导。
 * 本项目为公开只读数据库,无需鉴权,故返回空权限表。
 * 参考文档 https://umijs.org/docs/max/access
 * @returns 权限点映射;键为权限名,值为是否拥有该权限。
 */
export default () => {
  return {};
};
