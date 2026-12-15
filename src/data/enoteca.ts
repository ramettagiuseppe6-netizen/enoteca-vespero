export const ENOTECA_INFO = {
  name: 'Enoteca Vespero',
  addressLine1: 'Corso Italia 9',
  addressLine2: '95018 Riposto (CT) · La Vineria',
  mapsUrl:
    'https://www.google.com/maps/place/La+Vineria/@37.7318282,15.2051389,5a,75y,11.31h,89.35t/data=!3m7!1e1!3m5!1s9E8zr8DgPMLrD-muVzPtvw!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D0.646484000000001%26panoid%3D9E8zr8DgPMLrD-muVzPtvw%26yaw%3D11.312025!7i16384!8i8192!4m14!1m7!3m6!1s0x131406102e01ac73:0xa112d5c903fad518!2sLa+Vineria!8m2!3d37.7319782!4d15.205108!16s%2Fg%2F1ptw7m9qj!3m5!1s0x131406102e01ac73:0xa112d5c903fad518!8m2!3d37.7319782!4d15.205108!16s%2Fg%2F1ptw7m9qj?entry=ttu',
  streetViewEmbedUrl:
    'https://www.google.com/maps/embed?pb=!4v1797351325537!6m8!1m7!1s9E8zr8DgPMLrD-muVzPtvw!2m2!1d37.7318282240463!2d15.20513889011742!3f11.312025!4f-0.646484000000001!5f0.7820865974627469',
  phoneDisplay: '+39 095 000 0142',
  phoneHref: 'tel:+390950000142',
  email: 'cantina@vespero-demo.it',
  instagramUrl: 'https://instagram.com',
};

export interface TastingOption {
  glasses: '3' | '5';
  theme: 'territori' | 'macerati' | 'riserve';
  setting: 'banco' | 'tavolo';
}

export const TASTING_BOTTLE_COLORS: Record<TastingOption['theme'], string[]> = {
  territori: ['#B64935', '#E0B95B', '#7B2231', '#D6803A', '#4D1724'],
  macerati: ['#D98A3D', '#C96D2B', '#E3A84B', '#B8542A', '#DF9945'],
  riserve: ['#4E1520', '#691D2C', '#381018', '#832934', '#5A1B27'],
};
