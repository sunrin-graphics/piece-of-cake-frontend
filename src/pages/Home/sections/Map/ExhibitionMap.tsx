import * as s from './map.css';
import { colorVars } from '@/styles/theme/colors.css';

import {
  APIProvider,
  Map,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { useEffect } from 'react';
import { useMatch } from 'react-router';
import { Typography } from '@/components/ui/Typography';
import { EXHIBITION_VENUE } from '@/constants/exhibition';

const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
const mapId = import.meta.env.VITE_GOOGLE_MAPS_MAP_ID;

function ExhibitionVenueMarker() {
  const map = useMap();
  const markerLibrary = useMapsLibrary('marker');

  useEffect(() => {
    if (map == null || markerLibrary == null) return;

    const marker = new markerLibrary.AdvancedMarkerElement({
      map,
      position: EXHIBITION_VENUE.center,
    });

    return () => {
      try {
        marker.map = null;
      } catch {
        // Map DOM may already be gone during route transitions.
      }
    };
  }, [map, markerLibrary]);

  return null;
}

function ExhibitionMapView() {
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
        >
          <ExhibitionVenueMarker />
        </Map>
      </APIProvider>
    </div>
  );
}

export function ExhibitionMap() {
  const isHome = useMatch({
    path: '/', end: true,
  });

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

  /*
   * Route changes before exit animation ends — tear down Maps immediately
   * so marker cleanup does not run against a destroyed map instance.
   */
  if (isHome == null) {
    return (
      <div
        aria-hidden
        className={s.mapContainer}
      />
    );
  }

  return <ExhibitionMapView />;
}
