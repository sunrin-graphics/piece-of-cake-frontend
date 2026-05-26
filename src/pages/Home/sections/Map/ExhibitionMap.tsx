import * as s from './map.css';
import { colorVars } from '@/styles/theme/colors.css';

import { AdvancedMarker, APIProvider, Map } from '@vis.gl/react-google-maps';
import { Typography } from '@/components/ui/Typography';
import { EXHIBITION_VENUE } from '@/constants/exhibition';
import { mapStyles } from '@/pages/Home/sections/Map/mapStyles';

const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
const mapId = import.meta.env.VITE_GOOGLE_MAPS_MAP_ID;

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

  if (mapId == null || mapId === '') {
    return (
      <div className={s.mapFallback}>
        <Typography
          variant='body.default'
          color={colorVars.grayscale[65]}
          textAlign='center'
        >
          Google Maps Map ID가 설정되지 않았습니다.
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
          mapId={mapId}
          defaultCenter={EXHIBITION_VENUE.center}
          defaultZoom={16}
          gestureHandling='greedy'
          styles={mapStyles}
        >
          <AdvancedMarker position={EXHIBITION_VENUE.center} />
        </Map>
      </APIProvider>
    </div>
  );
}
