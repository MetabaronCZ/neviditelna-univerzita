import { FontAwesomeIconProps } from '@fortawesome/vue-fontawesome';
import {
  faEye,
  faBars,
  faCheck,
  faXmark,
  faEyeSlash,
  faCircleUser,
  faCircleNotch,
  IconDefinition,
  faEarthAmericas,
  faArrowRightFromBracket,
} from '@fortawesome/free-solid-svg-icons';

export const icos = {
  bars: faBars,
  spinner: faCircleNotch,
  user: faCircleUser,
  logout: faArrowRightFromBracket,
  globe: faEarthAmericas,
  cross: faXmark,
  success: faCheck,
  eye: faEye,
  eyeSlash: faEyeSlash,
} satisfies Record<string, IconDefinition>;

export const icoSizes = {
  default: '1x',
  small: 'sm',
  large: 'lg',
  larger: 'xl',
  largest: '2xl',
} satisfies Record<string, FontAwesomeIconProps['size']>;

export type IcoId = keyof typeof icos;
export type IcoSize = keyof typeof icoSizes;

export interface IcoProps {
  readonly ico: IcoId;
  readonly size?: IcoSize;
  readonly spin?: boolean;
}
