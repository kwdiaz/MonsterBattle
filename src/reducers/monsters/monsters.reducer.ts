import { createReducer } from '@reduxjs/toolkit';
import { Monster, BattleResult } from '../../models/interfaces/monster.interface';
import { clearBattle, fetchMonstersData, fightMonsters, setComputerMonster, setSelectedMonster } from './monsters.actions';

interface MonsterState {
  monsters: Monster[];
  selectedMonster: Monster | null;
  computerMonster: Monster | null;
  battleResult: BattleResult | null;
}

const initialState: MonsterState = {
  monsters: [],
  selectedMonster: null,
  computerMonster: null,
  battleResult: null,
};

export const monstersReducer = createReducer(initialState, (builder) => {

  builder.addCase(fightMonsters.fulfilled, (state, action) => ({
    ...state,
   battleResult: action.payload
  }));

  builder.addCase(clearBattle, (state, action) => ({
    ...state,
    battleResult: null,
  }));

  builder.addCase(fetchMonstersData.pending, (state) => ({
    ...state,
    monsters: [],
  }));

  builder.addCase(fetchMonstersData.rejected, (state) => ({
    ...state,
    monsters: [],
  }));

  builder.addCase(fetchMonstersData.fulfilled, (state, action) => ({
    ...state,
    monsters: action.payload,
  }));

  builder.addCase(setSelectedMonster, (state, action) => ({
    ...state,
    selectedMonster: action.payload,
  }));

  builder.addCase(setComputerMonster, (state, action) => ({
    ...state,
    computerMonster: action.payload,
  }));

  
});
