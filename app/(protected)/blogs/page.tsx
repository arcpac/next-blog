import { verifySession } from '@/lib/auth'
import BlogCards from './blogCards'

export default async function BlogsPage() {
    await verifySession()
    return (
        <div className='flex flex-col '>
            <BlogCards />
        </div>
    )
}
