import { useSyncExternalStore } from 'react';

import { useSearchParams } from 'next/navigation';

const noop = () => () => {};
const empty = new URLSearchParams();

/**
 * 정적 HTML은 쿼리 없이 만들어지므로, 첫 렌더는 빈 쿼리로 맞추고 곧바로 실제 쿼리로 다시 그린다.
 * 그냥 useSearchParams를 쓰면 /?category=... 로 바로 들어올 때 하이드레이션 오류가 난다.
 */
export const useHydratedSearchParams = () => {
  const searchParams = useSearchParams();
  const hydrated = useSyncExternalStore(
    noop,
    () => true,
    () => false
  );
  return { searchParams: hydrated ? new URLSearchParams(searchParams) : empty, hydrated };
};
