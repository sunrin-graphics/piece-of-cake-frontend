type MapTypeStyle = {
  featureType?: string;
  elementType?: string;
  stylers: Array<Record<string, string>>;
};

export const mapStyles: MapTypeStyle[] = [
  {
    featureType: 'administrative',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#492617' }],
  },
  {
    featureType: 'landscape',
    elementType: 'geometry.fill',
    stylers: [{ color: '#fff5e6' }],
  },
  {
    featureType: 'landscape',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#492617' }],
  },
  {
    featureType: 'landscape',
    elementType: 'labels.text.stroke',
    stylers: [{ color: '#492617' }],
  },
  {
    featureType: 'poi',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#492617' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry.fill',
    stylers: [{ color: '#9d8363' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry.stroke',
    stylers: [
      { color: '#9d8363' },
      { visibility: 'simplified' },
    ],
  },
  {
    featureType: 'road',
    elementType: 'labels',
    stylers: [
      { color: '#ff0000' },
      { weight: '1.00' },
    ],
  },
  {
    featureType: 'road',
    elementType: 'labels.text',
    stylers: [
      { visibility: 'on' },
      { weight: '3.14' },
      { lightness: '1' },
      { color: '#dacac3' },
      { gamma: '1.00' },
    ],
  },
  {
    featureType: 'road',
    elementType: 'labels.text.fill',
    stylers: [
      { color: '#492617' },
      { weight: '1.19' },
    ],
  },
  {
    featureType: 'road',
    elementType: 'labels.text.stroke',
    stylers: [
      { color: '#fff5e6' },
      { weight: '2.75' },
    ],
  },
  {
    featureType: 'road',
    elementType: 'labels.icon',
    stylers: [{ color: '#a2897e' }],
  },
  {
    featureType: 'water',
    elementType: 'geometry.fill',
    stylers: [{ color: '#d7c9b5' }],
  },
];
