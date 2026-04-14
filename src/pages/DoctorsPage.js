import React from 'https://esm.sh/react@18.3.1';
import { DoctorSearch } from '../components/DoctorSearch.js';

export function DoctorsPage({ doctors }) {
  return React.createElement(DoctorSearch, { doctors });
}
