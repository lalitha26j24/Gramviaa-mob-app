import { StateOption } from '@/types';

/**
 * Initial geographic focus: Tamil Nadu, India.
 * Local bodies listed here are real administrative units used as initial
 * selection examples; broader village-by-village directory expansion is planned
 * in dedicated Panchayat data phases.
 */
export const INDIA_STATES: StateOption[] = [
  {
    id: 'tn',
    name: 'Tamil Nadu',
    supported: true,
    districts: [
      {
        id: 'madurai',
        name: 'Madurai',
        localBodies: [
          { id: 'madurai-corp', name: 'Madurai', type: 'Municipal Corporation' },
          { id: 'melur-mun', name: 'Melur', type: 'Municipality' },
          { id: 'thirumangalam-mun', name: 'Thirumangalam', type: 'Municipality' },
          { id: 'alanganallur-tp', name: 'Alanganallur', type: 'Town Panchayat' },
          { id: 'vadipatti-tp', name: 'Vadipatti', type: 'Town Panchayat' },
        ],
      },
      {
        id: 'chennai',
        name: 'Chennai',
        localBodies: [{ id: 'gcc-corp', name: 'Greater Chennai', type: 'Municipal Corporation' }],
      },
      {
        id: 'coimbatore',
        name: 'Coimbatore',
        localBodies: [
          { id: 'cbe-corp', name: 'Coimbatore', type: 'Municipal Corporation' },
          { id: 'pollachi-mun', name: 'Pollachi', type: 'Municipality' },
          { id: 'mettupalayam-mun', name: 'Mettupalayam', type: 'Municipality' },
          { id: 'sulur-tp', name: 'Sulur', type: 'Town Panchayat' },
        ],
      },
      {
        id: 'trichy',
        name: 'Tiruchirappalli',
        localBodies: [
          { id: 'trichy-corp', name: 'Tiruchirappalli', type: 'Municipal Corporation' },
          { id: 'manapparai-mun', name: 'Manapparai', type: 'Municipality' },
          { id: 'lalgudi-tp', name: 'Lalgudi', type: 'Town Panchayat' },
          { id: 'musiri-tp', name: 'Musiri', type: 'Town Panchayat' },
        ],
      },
      {
        id: 'salem',
        name: 'Salem',
        localBodies: [
          { id: 'salem-corp', name: 'Salem', type: 'Municipal Corporation' },
          { id: 'attur-mun', name: 'Attur', type: 'Municipality' },
          { id: 'mettur-mun', name: 'Mettur', type: 'Municipality' },
          { id: 'omalur-tp', name: 'Omalur', type: 'Town Panchayat' },
        ],
      },
      {
        id: 'thanjavur',
        name: 'Thanjavur',
        localBodies: [
          { id: 'thanjavur-corp', name: 'Thanjavur', type: 'Municipal Corporation' },
          { id: 'kumbakonam-corp', name: 'Kumbakonam', type: 'Municipal Corporation' },
          { id: 'pattukkottai-mun', name: 'Pattukkottai', type: 'Municipality' },
          { id: 'orathanadu-tp', name: 'Orathanadu', type: 'Town Panchayat' },
        ],
      },
      {
        id: 'tirunelveli',
        name: 'Tirunelveli',
        localBodies: [
          { id: 'tvl-corp', name: 'Tirunelveli', type: 'Municipal Corporation' },
          { id: 'ambasamudram-mun', name: 'Ambasamudram', type: 'Municipality' },
          { id: 'cheranmahadevi-tp', name: 'Cheranmahadevi', type: 'Town Panchayat' },
        ],
      },
      {
        id: 'erode',
        name: 'Erode',
        localBodies: [
          { id: 'erode-corp', name: 'Erode', type: 'Municipal Corporation' },
          { id: 'gobichettipalayam-mun', name: 'Gobichettipalayam', type: 'Municipality' },
          { id: 'bhavani-mun', name: 'Bhavani', type: 'Municipality' },
          { id: 'perundurai-tp', name: 'Perundurai', type: 'Town Panchayat' },
        ],
      },
    ],
  },
  {
    id: 'ka',
    name: 'Karnataka',
    supported: false,
    note: 'Planned for future expansion after Tamil Nadu.',
    districts: [],
  },
  {
    id: 'kl',
    name: 'Kerala',
    supported: false,
    note: 'Planned for future expansion after Tamil Nadu.',
    districts: [],
  },
  {
    id: 'ap',
    name: 'Andhra Pradesh',
    supported: false,
    note: 'Planned for future expansion after Tamil Nadu.',
    districts: [],
  },
  {
    id: 'py',
    name: 'Puducherry (UT)',
    supported: false,
    note: 'Planned for future expansion after Tamil Nadu.',
    districts: [],
  },
];

export const DEFAULT_LOCATION = {
  stateId: 'tn',
  stateName: 'Tamil Nadu',
  districtId: 'madurai',
  districtName: 'Madurai',
  localBodyId: 'melur-mun',
  localBodyName: 'Melur',
  localBodyType: 'Municipality' as const,
};
