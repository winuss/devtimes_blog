const PostCardSkeleton = () => {
  return (
    <div className='rounded-[22px] bg-tile p-5 sm:p-6'>
      <div className='animate-pulse space-y-3'>
        <div className='h-5 w-40 rounded-md bg-foreground/10' />
        <div className='h-6 w-4/5 rounded-md bg-foreground/10' />
        <div className='h-4 w-full rounded-md bg-foreground/5' />
        <div className='h-4 w-2/3 rounded-md bg-foreground/5' />
      </div>
    </div>
  );
};

export default PostCardSkeleton;
