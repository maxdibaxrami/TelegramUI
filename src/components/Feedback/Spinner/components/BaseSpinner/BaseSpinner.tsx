import { SpinnerProps } from 'components/Feedback/Spinner/Spinner';
import { IconLarge } from './icons/large';
import { IconMedium } from './icons/medium';
import { IconSmall } from './icons/small';

interface BaseSpinnerProps {
  size: SpinnerProps['size'];
}

const componentBySize = {
  s: IconSmall,
  m: IconMedium,
  l: IconLarge,
};

export const BaseSpinner = ({ size }: BaseSpinnerProps) => {
  const Component = componentBySize[size];
  return <Component aria-hidden="true" />;
};
