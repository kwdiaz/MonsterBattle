import { Typography } from "@mui/material"
import { ProgressBar, StatsContainer} from "./MonsterStat.styled"

type MonsterCardProps = {
    value?: number
    title?: string
}

const MonsterStat: React.FC<MonsterCardProps> = ({ title, value }) => {
    return (
        <StatsContainer>
           <Typography>{title}</Typography>
           <ProgressBar variant="determinate" value={value}/>
        </StatsContainer>
    )
}

export { MonsterStat }