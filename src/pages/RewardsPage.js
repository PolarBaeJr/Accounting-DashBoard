import React from 'https://esm.sh/react@18.3.1';
import { RewardsDashboard } from '../components/RewardsDashboard.js';

export function RewardsPage({ rewards }) {
  return React.createElement(RewardsDashboard, { rewards });
}
