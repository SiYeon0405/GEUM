import Link from 'next/link';
import Icon from './Icon';
import ProductControls from './ProductControls';
import { teaStory, wareStory, packagingSection } from '../lib/product-copy';
export default function Product({ item }) {
  const tea = item.section === 'tea',
    list = '/' + item.list + '/';
  const story = (tea ? teaStory(item) : wareStory(item)) + packagingSection(item);
  return (
    <article id="product" className="page">
      <nav className="crumbs" aria-label="상품 경로">
        <Link href="/">Home</Link>
        <Icon name="next" />
        <Link href={'/' + item.section + '/'}>{tea ? 'TEA' : 'TEAWARE'}</Link>
        <Icon name="next" />
        <Link href={list}>{item.group}</Link>
      </nav>
      <ProductControls key={item.path} item={item} />
      <section className="p-more" dangerouslySetInnerHTML={{ __html: '<h2>상세정보</h2>' + story }} />
      <div className="p-bottom">
        <Link className="textlink" href={list}>
          <Icon name="prev" />
          목록으로
        </Link>
      </div>
    </article>
  );
}
