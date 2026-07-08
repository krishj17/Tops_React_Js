export default function formatFollowers(count){
    if(count>1000000){ // M
        return `${(count/1000000).toFixed(1)}M`
    } else if(count>1000){ // 100K
        return `${(count/1000).toFixed(0)}K`
    } else {
        return `${count}`
    }
}