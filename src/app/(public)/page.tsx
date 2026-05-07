import Banner from '@/components/home/Banner/Banner';
import Gallery from '@/components/home/Gallery/Gallery';
import { getCollection } from '@/lib/db';

async function getAxolotls() {
  try {
    const collection = await getCollection('axolotls');
    const docs = await collection.find({}).toArray();
    return docs.map(({ _id, ...rest }: { _id: unknown; [key: string]: unknown }) => ({ ...rest, _id: String(_id) }));
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const items = await getAxolotls();

  return (
    <>
      <Banner />
      <Gallery items={items} />
    </>
  );
}
