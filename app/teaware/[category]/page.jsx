import { Teaware } from '../../../components/Catalog';
import { warePaths, collections, wareGroups } from '../../../lib/catalog';
export const dynamicParams = false;
export function generateStaticParams() {
  return warePaths.map((category) => ({ category }));
}
export async function generateMetadata({ params }) {
  const type = warePaths.indexOf((await params).category);
  return { title: wareGroups[type] };
}
export default async function Category({ params }) {
  return <Teaware type={warePaths.indexOf((await params).category)} />;
}
