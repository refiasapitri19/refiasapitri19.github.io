import { content } from '../../content';
import { Portfolio } from '../../portfolio';
import { getPageMetadata } from '../../structure';

export const metadata = getPageMetadata('en', content.en.meta);

export default function Page() {
  return <Portfolio lang="en" />;
}
