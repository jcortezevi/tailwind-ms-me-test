
export default function HomePage() {
  return (
    <div>
      <p className='mb-4'>These squares should have a space between them</p>
      <div className='flex'>
        <div className='h-10 w-10 bg-red-500'></div>
        <div className='h-10 w-10 bg-blue-500 sm:ms-4'></div>
      </div>
      <div className='flex'>
        <div className='h-10 w-10 bg-green-500 sm:me-4'></div>
        <div className='h-10 w-10 bg-purple-500'></div>
      </div>
    </div>
  );
}
