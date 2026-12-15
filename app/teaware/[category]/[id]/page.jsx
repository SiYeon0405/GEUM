import Product from '../../../../components/Product';
import { items } from '../../../../lib/catalog';
const products = items.filter((p) => p.section === 'teaware');
export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ category: p.list.split('/')[1], id: String(p.i) }));
}
export async function generateMetadata({ params }) {
  const p = products[Number((await params).id)];
  return { title: p.en + ' ' + p.ko, description: p.copy };
}
export default async function Detail({ params }) {
  return <Product item={products[Number((await params).id)]} />;
}
