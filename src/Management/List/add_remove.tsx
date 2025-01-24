import { useSearchParams } from 'react-router-dom';

export default function AddRemove() {
  const [searchParams] = useSearchParams();
  const action = searchParams.get('action');
  console.log(action);
  return (
    <>
      <p>{action}</p>
    </>
  );
}
