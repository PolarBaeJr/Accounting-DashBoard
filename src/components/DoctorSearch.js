import React, { useMemo, useState } from 'https://esm.sh/react@18.3.1';

export function DoctorSearch({ doctors }) {
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState({ district: '', specialty: '', clinicType: '', language: '' });

  const filtered = useMemo(() => doctors.filter((d) =>
    (!q || `${d.name} ${d.address}`.toLowerCase().includes(q.toLowerCase())) &&
    (!filter.district || d.district === filter.district) &&
    (!filter.specialty || d.specialty === filter.specialty) &&
    (!filter.clinicType || d.clinicType === filter.clinicType) &&
    (!filter.language || d.language.includes(filter.language))
  ), [doctors, q, filter]);

  const pick = (field) => [...new Set(doctors.map((d) => d[field]))];

  return React.createElement('section', { className: 'doctor-search' },
    React.createElement('div', { className: 'card' },
      React.createElement('input', { placeholder: 'Search doctor / clinic 搜尋醫生或診所', value: q, onChange: (e) => setQ(e.target.value) }),
      React.createElement('div', { className: 'filters' },
        ['district', 'specialty', 'clinicType'].map((f) => React.createElement('select', {
          key: f,
          value: filter[f],
          onChange: (e) => setFilter({ ...filter, [f]: e.target.value }),
        },
        React.createElement('option', { value: '' }, `All ${f}`),
        ...pick(f).map((v) => React.createElement('option', { key: v, value: v }, v))
        )),
        React.createElement('select', {
          value: filter.language,
          onChange: (e) => setFilter({ ...filter, language: e.target.value }),
        },
        React.createElement('option', { value: '' }, 'All languages'),
        React.createElement('option', { value: 'English' }, 'English'),
        React.createElement('option', { value: '廣東話' }, '廣東話'),
        React.createElement('option', { value: '普通話' }, '普通話')
        )
      )
    ),
    React.createElement('div', { className: 'split' },
      React.createElement('div', { className: 'card map-box' },
        React.createElement('h4', null, 'Map View 地圖檢視 (mock)'),
        React.createElement('p', { className: 'muted' }, filtered.map((d) => `${d.name} (${d.lat}, ${d.lng})`).join(' • '))
      ),
      React.createElement('div', { className: 'card' },
        React.createElement('h4', null, 'List View 列表'),
        React.createElement('ul', { className: 'list' },
          filtered.map((d) => React.createElement('li', { key: d.id },
            React.createElement('strong', null, d.name),
            React.createElement('div', { className: 'muted' }, `${d.district} · ${d.specialty} · ${d.clinicType}`),
            React.createElement('div', null, d.address)
          ))
        )
      )
    )
  );
}
