import { Tea } from '../../../components/Catalog';
import { paths, collections, wareGroups } from '../../../lib/catalog';
export const dynamicParams = false;
export function generateStaticParams() {
  return paths.map((category) => ({ category }));
}
export async function generateMetadata({ params }) {
  const type = paths.indexOf((await params).category);
  return { title: collections[type][0] };
}
export default async function Category({ params }) {
  return <Tea type={paths.indexOf((await params).category)} />;
}
