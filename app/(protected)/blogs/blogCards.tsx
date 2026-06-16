import { Suspense } from 'react'
import BlogSkeleton from '../ui/BlogSkeleton'
import BlogList from './BlogList'
import FollowersList from './FollowersList'

const BlogCards = () => {
    return (
        <div>
            <div className='py-12'>
                <Suspense fallback={<>Loading followers</>}>
                    <FollowersList />
                </Suspense>
            </div>
            <div>
                <ul className="space-y-4">
                    <Suspense fallback={<BlogSkeleton />}>
                        <BlogList />
                    </Suspense>
                </ul>
            </div>
        </div>
    )
}

export default BlogCards
