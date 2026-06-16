import { verifySession } from '@/lib/auth'
import BlogCards from './blogCards'

export default async function BlogsPage() {
    return (
        <div className='flex flex-col '>
            <BlogCards />
        </div>
    )
}
