import React, { useEffect } from 'react'

export default async function PostsPage() {

    const response = await fetch('https://jsonplaceholder.typicode.com/posts')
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

