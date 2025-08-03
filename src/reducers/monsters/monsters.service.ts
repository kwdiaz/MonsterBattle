import { API_URL } from '../../constants/env';
import { BattleResult, Monster } from '../../models/interfaces/monster.interface';

const getAll = async (): Promise<Monster[]> =>
  await fetch(`${API_URL}/monsters`).then((response) => response.json());

const fightMonsters = async ({ monster1Id, monster2Id }: { monster1Id: string; monster2Id: string }): Promise<BattleResult> =>
  await fetch(`${API_URL}/battle`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ monster1Id, monster2Id }),
  }).then((response) => response.json());




export const MonsterService = {
  getAll,
  fightMonsters
};
