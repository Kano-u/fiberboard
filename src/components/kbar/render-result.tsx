import { KBarResults, useMatches, type ActionImpl } from 'kbar';
import ResultItem from './result-item';

import { T } from '@/i18n/T';

function createResultRenderer(currentRootActionId: string) {
  return function renderResult({ item, active }: { item: ActionImpl | string; active: boolean }) {
    return typeof item === 'string' ? (
      <div className='text-muted-foreground px-4 pt-3 pb-1 text-xs font-medium tracking-wider uppercase'>
        {item}
      </div>
    ) : (
      <ResultItem action={item} active={active} currentRootActionId={currentRootActionId} />
    );
  };
}
export default function RenderResults() {
  const { results, rootActionId } = useMatches();

  if (!results.length) {
    return (
      <div className='text-muted-foreground flex h-full items-center justify-center px-4 text-center text-sm'>
        <T>没有找到匹配项</T>
      </div>
    );
  }

  return <KBarResults items={results} onRender={createResultRenderer(rootActionId ?? '')} />;
}
