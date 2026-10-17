import { createContext, useContext } from 'react';
import type { Resources } from './en';
import { DICTS, type Lang } from './index';

export const LangContext = createContext<Lang>('en');

/** The dictionary for the document being rendered, prices filled in. */
export function useDict(): Resources {
  return DICTS[useContext(LangContext)];
}

/** The language of the document being rendered. */
export function useLang(): Lang {
  return useContext(LangContext);
}
