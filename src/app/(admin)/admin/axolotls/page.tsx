import { getCollection } from '@/lib/db';
import AxolotlsManager from './AxolotlsManager';

async function getAxolotls() {
  try {
    const collection = await getCollection('axolotls');
    const docs = await collection.find({}).toArray();
    return docs.map(({ _id, ...rest }: { _id: unknown; [key: string]: unknown }) => ({ ...rest, _id: String(_id) }));
  } catch {
    return [];
  }
}

export default async function AxolotlsPage() {
  const items = await getAxolotls();
  return <AxolotlsManager items={items} />;
}
