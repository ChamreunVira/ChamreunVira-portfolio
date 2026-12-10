export type CopyIconName = 'markdown' | 'prompt';

export interface CopyOption {
  id: string;
  label: string;
  hint?: string;
  icon?: CopyIconName;
  text: string;
}
