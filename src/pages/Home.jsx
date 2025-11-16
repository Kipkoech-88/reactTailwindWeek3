import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import useFetch from '../hooks/useFetch';
import { useState } from 'react';

export default function Home() {
  const [userId, setUserId] = useState(1);
  const { data, loading, error } = useFetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
  return (
    <>
      <Header title='Week 3 Assignment' />
      <div className='max-w-3xl mx-auto p-4 space-y-4'>
        <Card title='User Info'>
          {loading && 'Loading...'}
          {error && 'Error fetching data'}
          {data && (
            <div>
              <p>Name: {data.name}</p>
              <p>Email: {data.email}</p>
            </div>
          )}
        </Card>
        <div className='flex gap-2'>
          <Button onClick={() => setUserId(id => Math.max(1, id-1))} className='bg-gray-300'>Prev</Button>
          <Button onClick={() => setUserId(id => id+1)} className='bg-blue-500 text-white'>Next</Button>
        </div>
      </div>
    </>
  );
}