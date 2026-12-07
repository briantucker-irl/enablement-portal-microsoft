export default {
  id: 'hpe',
  title: 'HPE',
  subtitle: 'Enablement Portal',
  description: 'Onboarding training, team and role-based Spark™ prompts, a prompt builder, and resources to help HPE teams get the most out of the BlueOcean Platform',
  promptBuilder: true,
  roleLabel: 'Team or Role',
  stats: {
    roles: 23,
    prompts: '590+'
  },
  // HPE's competitive sets (cohorts) as they appear in Spark's selector.
  // A prompt is answered against whichever set is selected in the session,
  // so people need to be in the right one before they paste.
  competitiveSets: [
    {
      name: 'HPE',
      short: 'HPE (main)',
      about: 'HPE against its main enterprise technology competitors',
      brands: ['Amazon Web Services', 'Cisco', 'Dell Technologies', 'IBM', 'Microsoft Azure', 'VMware', 'Oracle', 'NetApp']
    },
    {
      name: 'HPE AI Competitive Set',
      short: 'AI',
      about: 'AI infrastructure',
      brands: ['AWS AI Infrastructure', 'Dell AI Technologies', 'CoreWeave', 'Cisco AI', 'Lenovo AI Infrastructure', 'Supermicro']
    },
    {
      name: 'HPE Storage Competitive Set',
      short: 'Storage',
      about: 'Storage',
      brands: ['Dell Storage', 'IBM Storage Solutions', 'NetApp', 'EverPureData', 'Lenovo Storage', 'Hitachi Vantara', 'Vast Data']
    },
    {
      name: 'HPE Greenlake Competitive Set',
      short: 'GreenLake',
      about: 'Hybrid cloud',
      brands: ['Google Distributed Cloud', 'AWS Hybrid', 'VMware Cloud Foundation', 'Microsoft Azure', 'Red Hat Hybrid Cloud', 'Oracle Cloud at Customer', 'Nutanix Cloud Platform', 'Dell APEX']
    },
    {
      name: 'HPE Networking Competitive Set',
      short: 'Networking',
      about: 'Networking',
      brands: ['Palo Alto Networks', 'Dell Networking', 'Fortinet', 'Nokia Networking', 'Extreme Networks']
    }
  ]
};
