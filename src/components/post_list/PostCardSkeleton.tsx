const PostCardSkeleton = () => {
  return (
    <div className='flex w-full animate-pulse gap-3 py-5 sm:gap-4 sm:py-6'>
      <div className='size-9 shrink-0 rounded-full bg-muted sm:size-10' />
      <div className='flex-1 space-y-2.5'>
        <div className='h-4 w-40 rounded-md bg-muted' />
        <div className='h-5 w-4/5 rounded-lg bg-muted' />
        <div className='h-4 w-full rounded-md bg-muted/70' />
        <div className='h-4 w-2/3 rounded-md bg-muted/70' />
      </div>
    </div>
  );
};

export default PostCardSkeleton;
