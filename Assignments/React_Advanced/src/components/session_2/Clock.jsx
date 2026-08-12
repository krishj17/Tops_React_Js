import { useCurrentTime } from "./useCurrentTime"

function Clock() {
    const { time } = useCurrentTime();
    return (
        <div>
            {time}
        </div>
    )
}

export default Clock