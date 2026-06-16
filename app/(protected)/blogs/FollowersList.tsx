import { FollowersAvatar } from '../ui/FollowersAvatar'
import getFollowers from './followers'

const FollowersList = async () => {
    const followers = await getFollowers()
    return (
        <div>
            Followers
            <FollowersAvatar followersId={followers} />
        </div>
    )
}

export default FollowersList
