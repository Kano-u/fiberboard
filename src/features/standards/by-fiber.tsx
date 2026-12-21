'use client';

import { useLocale, useTranslations } from 'next-intl';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Icons } from '@/components/icons';
import { copyWithToast } from '@/lib/clipboard';
import { cn } from '@/lib/utils';
import { citationText, normalizeSearch, standardLabel, type ComboGroup } from './matcher';
import { recordFiberQuery } from './fiber-query-stats';
import { STATUS_TONE, type StandardRow } from './types';

import { T } from '@/i18n/T';
function StepDots({ steps }: { steps: ComboGroup['steps'] }) {
  const t = useTranslations();
  const translateValue = (value: string) => (t.has(value) ? t(value) : value);
  return (
    <span className='flex items-center gap-1'>
      {steps.map((step) => (
        <span
          key={step.step}
          title={
            step.missing
              ? `${translateValue(step.stage)} · ${t('未收录')}`
              : translateValue(step.stage)
          }
          className={`size-1.5 rounded-full ${
            step.missing ? 'bg-muted-foreground/25' : 'bg-success/60'
          }`}
        />
      ))}
    </span>
  );
}

function StatusTag({ status }: { status: string }) {
  const t = useTranslations();
  return (
    <span
      className={`rounded px-1.5 py-0.5 text-[11px] leading-none ${
        STATUS_TONE[status] ?? 'bg-muted text-muted-foreground'
      }`}
    >
      {t.has(status) ? t(status) : status}
    </span>
  );
}

function firstRowOf(group: ComboGroup): StandardRow | null {
  const ordered = group.steps.flatMap((step) => step.rows);
  return ordered.find((row) => row.status === '现行') ?? ordered[0] ?? null;
}

export default function ByFiber({
  groups,
  activeKey,
  initialFiber = '',
  onSelect
}: {
  groups: ComboGroup[];
  activeKey: string | null;
  initialFiber?: string;
  onSelect: (key: string) => void;
}) {
  const t = useTranslations();
  const locale = useLocale();
  const translateValue = (value: string) => (t.has(value) ? t(value) : value);
  const separator = locale === 'zh' || locale === 'ja' ? '、' : ', ';
  const list = (values: string[]) => values.map(translateValue).join(separator);
  const [query, setQuery] = useState(initialFiber);
  const [pickedRowId, setPickedRowId] = useState<string | null>(null);
  const recordedInitial = useRef(false);

  /** 选中料子即视为一次检索，用于仪表盘关系图的近 30 天热度。 */
  const selectCombo = (name: string, key: string) => {
    recordFiberQuery(name);
    onSelect(key);
    setPickedRowId(null);
  };

  const visible = useMemo(() => {
    const keyword = normalizeSearch(query);
    if (!keyword) return groups;
    return groups.filter((group) =>
      [group.name, ...group.components, ...group.aliases].some((text) => {
        // 原始数据是中文，界面按当前语言展示；中英文都要能搜到。
        return (
          normalizeSearch(text).includes(keyword) ||
          normalizeSearch(t.has(text) ? t(text) : text).includes(keyword)
        );
      })
    );
  }, [groups, query, t]);

  const group = groups.find((item) => item.key === activeKey) ?? null;
  const activeRow = group
    ? (group.rows.find((row) => row.id === pickedRowId) ?? firstRowOf(group))
    : null;

  // 从关系图跳入时，预填纤维名并自动选中第一个匹配的料子。
  useEffect(() => {
    if (!initialFiber || activeKey) return;
    if (!recordedInitial.current) {
      recordedInitial.current = true;
      recordFiberQuery(initialFiber);
    }
    const keyword = normalizeSearch(initialFiber);
    const match = groups.find((item) =>
      [item.name, ...item.components, ...item.aliases].some((text) =>
        normalizeSearch(text).includes(keyword)
      )
    );
    if (match) onSelect(match.key);
  }, [initialFiber, activeKey, groups, onSelect]);

  return (
    <div className='grid min-w-0 gap-4 lg:grid-cols-[290px_minmax(0,1fr)]'>
      <div className='skin-card text-card-foreground flex h-fit min-w-0 flex-col gap-3 p-3 lg:sticky lg:top-4'>
        <input
          className='skin-input w-full px-3 py-1.5 text-sm outline-none'
          placeholder={t('搜料子，如 涤棉 / 羊绒')}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.nativeEvent.isComposing) recordFiberQuery(query);
          }}
        />
        <div className='flex items-center justify-between px-1 text-[11px] text-muted-foreground'>
          <span>
            {visible.length} {t('种料子')}
          </span>
          <span className='flex items-center gap-1'>
            <span className='bg-success/60 size-1.5 rounded-full' /> <T>已收录</T>
          </span>
        </div>
        <div className='flex max-h-[62vh] flex-col gap-0.5 overflow-auto pr-1'>
          {visible.map((item) => {
            const active = item.key === activeKey;
            return (
              <button
                key={item.key}
                type='button'
                onClick={() => {
                  selectCombo(item.name, item.key);
                }}
                className={`flex min-w-0 flex-col gap-0.5 rounded-md px-2 py-1.5 text-left transition-colors ${
                  active ? 'fiber-item-active' : 'hover:bg-muted/60'
                }`}
              >
                <span className='flex min-w-0 items-center justify-between gap-2'>
                  <span className={`truncate text-sm ${active ? 'font-medium' : ''}`}>
                    <T>{item.name}</T>
                  </span>
                  <StepDots steps={item.steps} />
                </span>
                <span className='text-muted-foreground truncate text-[11px]'>
                  {item.components.map(translateValue).join(' / ')}
                  {item.complete ? '' : ` · ${t('缺')} ${list(item.missingStages)}`}
                </span>
              </button>
            );
          })}
          {visible.length === 0 && (
            <p className='text-muted-foreground px-1 py-6 text-center text-xs'>
              <T>没有匹配的料子</T>
            </p>
          )}
        </div>
      </div>

      {!group ? (
        <div className='skin-card flex min-h-[360px] flex-col items-center justify-center gap-4 p-8 text-center'>
          <span className='empty-badge' aria-hidden='true'>
            <Icons.search className='size-6' />
          </span>
          <div className='flex flex-col gap-1'>
            <p className='text-foreground text-base font-semibold'>
              <T>选一种料子开始</T>
            </p>
            <p className='text-muted-foreground text-sm'>
              <T>从左边选一种料子，右边会列出它的三步检测路线</T>
            </p>
          </div>
          <div className='flex flex-wrap justify-center gap-2'>
            {groups
              .filter((item) => item.complete)
              .slice(0, 3)
              .map((item) => (
                <button
                  key={item.key}
                  type='button'
                  onClick={() => selectCombo(item.name, item.key)}
                  className='skin-chip hover:brightness-105'
                >
                  <T>{item.name}</T>
                </button>
              ))}
          </div>
        </div>
      ) : (
        <div className='flex min-w-0 flex-col gap-3'>
          <div className='flex flex-wrap items-start justify-between gap-3'>
            <div className='flex flex-col gap-1'>
              <div className='flex items-center gap-2'>
                <h2 className='text-lg font-medium'>
                  <T>{group.name}</T>
                </h2>
                {group.complete ? (
                  <span className='bg-success/10 text-success px-2 py-0.5 text-[11px]'>
                    <T>三步齐全</T>
                  </span>
                ) : (
                  <span className='bg-brand-yellow/10 text-brand-yellow px-2 py-0.5 text-[11px]'>
                    {t('缺')} {list(group.missingStages)}
                  </span>
                )}
              </div>
              <p className='text-muted-foreground text-xs'>
                {group.components.map(translateValue).join(' / ')}
                {group.aliases.length > 0 &&
                  `　${t('也写作 {names}', { names: list(group.aliases) })}`}
              </p>
            </div>
            <button
              type='button'
              onClick={() => copyWithToast(citationText(group))}
              className='skin-btn-secondary text-xs'
            >
              <T>复制依据清单</T>
            </button>
          </div>

          <div className='grid gap-3 md:grid-cols-3'>
            {group.steps.map((step) => (
              <div
                key={step.step}
                className={cn(
                  'flex flex-col gap-2',
                  step.missing
                    ? 'border-border bg-muted/30 rounded-lg border border-dashed p-3'
                    : 'skin-card p-3'
                )}
              >
                <div className='flex items-center justify-between gap-1 text-[11px]'>
                  <span className='text-muted-foreground'>{t('第 {n} 步', { n: step.step })}</span>
                  <span className='flex items-center gap-1.5'>
                    {step.multi && (
                      <span className='text-primary text-[10px]'>
                        {t('{n} 种做法', { n: step.rows.length })}
                      </span>
                    )}
                    <span className='font-medium'>{translateValue(step.stage)}</span>
                  </span>
                </div>

                {step.missing ? (
                  <p className='text-muted-foreground py-1 text-xs'>
                    <T>未收录</T>
                  </p>
                ) : (
                  <div className='flex flex-col gap-1.5'>
                    {step.rows.map((row) => {
                      const picked = activeRow?.id === row.id;
                      return (
                        <button
                          key={row.id}
                          type='button'
                          onClick={() => setPickedRowId(row.id)}
                          className={`flex flex-col gap-1 rounded-md border px-2 py-1.5 text-left transition-colors ${
                            picked
                              ? 'border-primary bg-primary/5'
                              : 'border-transparent hover:bg-muted/60'
                          }`}
                        >
                          <span className='text-sm leading-tight'>
                            {translateValue(row.method)}
                          </span>
                          <span className='text-muted-foreground font-mono text-[11px] leading-tight'>
                            {standardLabel(row)}
                          </span>
                          <span className='flex items-center gap-1'>
                            <StatusTag status={row.status} />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>

          {activeRow && (
            <div className='skin-card text-card-foreground p-3'>
              <div className='mb-3 flex flex-wrap items-center justify-between gap-2'>
                <span className='text-sm font-medium'>
                  <T>依据</T> · {translateValue(activeRow.method)} {standardLabel(activeRow)}
                </span>
                <div className='flex items-center gap-2'>
                  {activeRow.pdf_file && (
                    <a
                      href={`/dashboard/documents?q=${encodeURIComponent(activeRow.standard_no)}`}
                      className='skin-btn-secondary text-xs'
                    >
                      {t('查看文档')}
                    </a>
                  )}
                  <button
                    type='button'
                    onClick={() =>
                      copyWithToast(
                        [
                          `${translateValue(group.name)} ${translateValue(activeRow.stage)}: ${translateValue(activeRow.method)} ${standardLabel(activeRow)} (${translateValue(activeRow.status)})`,
                          activeRow.reagent
                            ? `${t('试剂')}: ${translateValue(activeRow.reagent)}`
                            : '',
                          activeRow.excludes
                            ? `${t('不适用')}: ${translateValue(activeRow.excludes)}`
                            : '',
                          `${t('出处')}: ${translateValue(activeRow.source)}`
                        ]
                          .filter(Boolean)
                          .join('\n')
                      )
                    }
                    className='text-muted-foreground hover:text-foreground text-xs underline'
                  >
                    <T>复制这条</T>
                  </button>
                </div>
              </div>
              <dl className='grid grid-cols-2 gap-x-4 gap-y-3 text-xs md:grid-cols-3'>
                {[
                  ['标准名称', activeRow.standard_title || '—'],
                  ['试剂', activeRow.reagent || '—'],
                  ['年份', activeRow.standard_year || '—'],
                  ['状态', activeRow.status],
                  ['不适用', activeRow.excludes || '—'],
                  ['备注', activeRow.notes || '—'],
                  ['出处', activeRow.source]
                ].map(([label, value]) => (
                  <div key={label} className='flex flex-col gap-0.5'>
                    <dt className='text-muted-foreground'>
                      <T>{label}</T>
                    </dt>
                    <dd className='break-words'>
                      <T>{value}</T>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
