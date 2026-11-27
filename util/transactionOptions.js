const valueOptions = [
  {
    value: 'rent',
    path: '/rent',
    disabled:'available'
  },
  {
    value: 'rented-back',
    path: '/rentback',
    disabled:'rented'
  },
  {
    value: 'sold',
    path: '/sell',
    disabled:'available'
  },
  {
    value: 'buyback',
    path: '/buyback',
    disabled:'sold'
  },
  {
    value: 'inservice',
    path: '/inservice',
    disabled:'available'
  },
  {
    value: 'service-back',
    path: '/serviceback',
    disabled:'inservice'
  },
  {
    value: 'suspended',
    path: '/suspended',
    disabled:'available'
  },
  {
    value: 'activated',
    path: '/activated',
    disabled:'suspended'
  }
];

export default valueOptions;