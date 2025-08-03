import { Monster } from "../../models/interfaces/monster.interface"
import { MonsterStat } from "../monster-stat/MonsterStat"
import { BattleMonsterCard, BattleMonsterTitle, MonsterBattleImage, MonsterBattleDivider } from "./MonsterBattleCard.styled"

type MonsterCardProps = {
    monster?: Monster | null
    title?: string
}

const MonsterBattleCard: React.FC<MonsterCardProps> = ({ title, monster }) => {
    return (
        <BattleMonsterCard centralized>
            {monster && <MonsterBattleImage src={monster?.imageUrl} ></MonsterBattleImage>}
            <BattleMonsterTitle>{title!}</BattleMonsterTitle>
            {monster && <MonsterBattleDivider />}
            {monster && <MonsterStat title="HP" value={monster.hp}/>}
            {monster && <MonsterStat title="Attack" value={monster.attack}/>}
            {monster && <MonsterStat title="Defense" value={monster.defense}/>}
            {monster && <MonsterStat title="Speed" value={monster.speed}/>}

        </BattleMonsterCard>
    )
}

export { MonsterBattleCard }