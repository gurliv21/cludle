import { navigateTo } from '@devvit/web/client';
import { useCounter } from './hooks/useCounter';
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import GameScreen from './screens/GameScreen';
import HomeScreen from './screens/HomeScreen';
export const App = () => {

  return (
    <HomeScreen/>
  );
};
