import React, { useEffect } from 'react'

type PostPageProps = {
    params: Promise<{ id: string }>
}

export default async function PostPage({ params }: PostPageProps) {
    const { id } = await params
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/{id}`)
    const posts = await response.json()
    useEffect(() => {
        return () => {
        }
    }, [])

    return (
        <div>
            {
            }
        </div>
    )
}

