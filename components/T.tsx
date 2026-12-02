'use client';

import type { AllHTMLAttributes, ElementType } from 'react';
import type { TKey } from '@/data/i18n';
import { useLang } from './LanguageProvider';

type Props = Omit<AllHTMLAttributes<HTMLElement>, 'as'> & { [data: `data-${string}`]: string | boolean | undefined } & { k: TKey; as?: ElementType };

// Translated string; some strings carry inline markup (<strong>, <bdi>), so they are set as HTML.
// The strings come from our own data files, never from user input.
export function T({ k, as: Tag = 'span', ...rest }: Props) {
  const { dict } = useLang();
  return <Tag {...rest} data-i18n={k} dangerouslySetInnerHTML={{ __html: dict[k] }} />;
}
