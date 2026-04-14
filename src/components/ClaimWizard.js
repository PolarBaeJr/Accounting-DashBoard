import React, { useState } from 'https://esm.sh/react@18.3.1';

export function ClaimWizard({ onSubmit }) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({ type: 'Outpatient', amount: '', details: '', doc: '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!data.amount || Number(data.amount) <= 0) e.amount = 'Enter a valid amount.';
    if (!data.details.trim()) e.details = 'Please provide claim details.';
    if (step >= 2 && !data.doc.trim()) e.doc = 'Please input a document filename.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (!validate()) return;
    setStep((s) => Math.min(3, s + 1));
  };

  const submit = () => {
    if (!validate()) return;
    onSubmit({
      type: data.type,
      amountHKD: Number(data.amount),
      submittedAt: new Date().toISOString().slice(0, 10),
      status: 'Submitted',
    });
    setData({ type: 'Outpatient', amount: '', details: '', doc: '' });
    setStep(1);
  };

  return React.createElement('div', { className: 'card' },
    React.createElement('h3', null, `Claim Wizard Step ${step}/3 索償流程`),
    step === 1 && React.createElement('div', { className: 'form-grid' },
      React.createElement('label', null, 'Claim Type',
        React.createElement('select', { value: data.type, onChange: (e) => setData({ ...data, type: e.target.value }) },
          ['Inpatient', 'Outpatient', 'Travel', 'Other'].map((t) => React.createElement('option', { key: t, value: t }, t))
        )
      ),
      React.createElement('label', null, 'Amount (HKD)',
        React.createElement('input', { value: data.amount, onChange: (e) => setData({ ...data, amount: e.target.value }), type: 'number' }),
        errors.amount && React.createElement('small', { className: 'error' }, errors.amount)
      ),
      React.createElement('label', null, 'Claim details 詳情',
        React.createElement('textarea', { value: data.details, onChange: (e) => setData({ ...data, details: e.target.value }) }),
        errors.details && React.createElement('small', { className: 'error' }, errors.details)
      )
    ),
    step === 2 && React.createElement('div', { className: 'form-grid' },
      React.createElement('label', null, 'Upload documents 上載文件 (mock file name)',
        React.createElement('input', { value: data.doc, onChange: (e) => setData({ ...data, doc: e.target.value }), placeholder: 'receipt.pdf' }),
        errors.doc && React.createElement('small', { className: 'error' }, errors.doc)
      )
    ),
    step === 3 && React.createElement('div', { className: 'review' },
      React.createElement('p', null, `Type: ${data.type}`),
      React.createElement('p', null, `Amount: HKD ${data.amount}`),
      React.createElement('p', null, `Details: ${data.details || '-'}`),
      React.createElement('p', null, `Document: ${data.doc || '-'}`)
    ),
    React.createElement('div', { className: 'btn-row' },
      step > 1 && React.createElement('button', { className: 'btn secondary', onClick: () => setStep(step - 1) }, 'Back 返回'),
      step < 3
        ? React.createElement('button', { className: 'btn primary', onClick: next }, 'Next 下一步')
        : React.createElement('button', { className: 'btn primary', onClick: submit }, 'Submit Claim 提交索償')
    )
  );
}
