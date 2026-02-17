import { ButtonHTMLAttributes } from 'vue';

export interface ButtonRawProps {
  readonly type?: ButtonHTMLAttributes['type'];
  readonly title?: string;
  readonly disabled?: boolean;
  readonly onClick?: () => void;
}
