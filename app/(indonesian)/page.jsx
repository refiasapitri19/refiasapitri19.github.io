import { content } from '../content';
import { Portfolio } from '../portfolio';
import { getPageMetadata } from '../structure';

export const metadata = getPageMetadata('id', content.id.meta);

export default function Page() {
  return <Portfolio lang="id" />;
}
