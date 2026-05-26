import * as s from './map.css';
import { colorVars } from '@/styles/theme/colors.css';

import { APIProvider, Map, Marker } from '@vis.gl/react-google-maps';
import { Typography } from '@/components/ui/Typography';
import { EXHIBITION_VENUE } from '@/constants/exhibition';
import { mapStyles } from '@/pages/Home/sections/Map/mapStyles';

const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

export function ExhibitionMap() {
  if (apiKey == null || apiKey === '') {
    return (
      <div className={s.mapFallback}>
        <Typography
          variant='body.default'
          color={colorVars.grayscale[65]}
          textAlign='center'
        >
          Google Maps API Key가 설정되지 않았습니다.
        </Typography>
      </div>
    );
  }

  return (
    <div
      data-map-root
      className={s.mapContainer}
    >
      <APIProvider
        apiKey={apiKey}
        language='ko'
        region='KR'
      >
        <Map
          disableDefaultUI
          className={s.map}
          defaultCenter={EXHIBITION_VENUE.center}
          defaultZoom={16}
          gestureHandling='greedy'
          styles={mapStyles}
        >
          <Marker position={EXHIBITION_VENUE.center} />
        </Map>
      </APIProvider>
    </div>
  );
}
