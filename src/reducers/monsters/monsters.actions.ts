import { createAction, createAsyncThunk } from '@reduxjs/toolkit';
import { Monster, BattleResult } from '../../models/interfaces/monster.interface';
import { MonsterService } from './monsters.service';

export const fetchMonstersData = createAsyncThunk<Monster[]>(
  'monsters/fetchMonstersData',
  MonsterService.getAll,
);

export const setSelectedMonster = createAction<Monster | null>(
  'monsters/setSelectedMonster',
);


export const setComputerMonster = createAction<Monster | null>(
  'monsters/setComputerMonster',
)


export const fightMonsters = createAsyncThunk<BattleResult,{ monster1Id: string; monster2Id: string } >(
  'monsters/fightMonsters',
  MonsterService.fightMonsters,
)

export const clearBattle = createAction(
  'monsters/clearBattle',
 
)