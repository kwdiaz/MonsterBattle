import styled from "@emotion/styled"
import { Card, LinearProgress, linearProgressClasses } from "@mui/material"
import { colors } from "../../constants/colors"


export const StatsContainer = styled.div(() => ({
    
    width: '100%',
    
}))

export const ProgressBar = styled(LinearProgress)(() => ({
    height: 8,
    borderRadius: 15,
    [`&.${linearProgressClasses.colorPrimary}`]: {
        backgroundColor: colors.progressBarBackground,
    },
    [`& .${linearProgressClasses.bar}`]: {
        borderRadius: 15,
        backgroundColor: colors.progressColor,
    },
}));

