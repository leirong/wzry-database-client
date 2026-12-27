import * as itemService from '@/services/item';
import { useEffect, useState } from 'react';

/**
 * 装备列表的全局 model(useModel('items'))。挂载时并行拉取常规模式与边境突围模式的全部道具。
 * @returns items 常规模式道具;bjtwItems 边境突围模式道具;loading 是否正在请求。
 */
const useItems = () => {
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<API.Item[]>([]);
  const [bjtwItems, setBjtwItems] = useState<API.BjtwItem[]>([]);
  useEffect(() => {
    setLoading(true);
    Promise.allSettled([
      itemService.queryItems(),
      itemService.queryBjtwItems(),
    ]).then(([normalRes, bjtwRes]) => {
      if (normalRes.status === 'fulfilled') {
        setItems(normalRes.value.data || []);
      }
      if (bjtwRes.status === 'fulfilled') {
        setBjtwItems(bjtwRes.value.data || []);
      }
      setLoading(false);
    });
  }, []);
  return {
    items,
    bjtwItems,
    loading,
  };
};

export default useItems;
