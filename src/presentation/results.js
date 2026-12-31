// PUT THE TEST RESULTS HERE.
// While a value is null the presentation shows only the prediction and says "Testing now".
// As soon as you type a measured number, it appears on the results slide beside the prediction.
//
// skin   = the average skin-sensor temperature (T5 and T6) in the last 10 minutes of a run, in °C
// curve  = optional: points of the whole run as [minute, °C], for example [[0, 36], [10, 36], [15, 27], [40, 19.4]]

export const RUNS = [
  { id: 'flat', name: 'CryoCap: flat channels and Epsom-salt pouch', short: 'CryoCap', color: '#2E5FA8', predicted: 19.0, skin: null, curve: null },
  { id: 'ice', name: 'Flat channels and plain ice', short: 'Plain ice', color: '#C98A00', predicted: 20.3, skin: null, curve: null },
  { id: 'tube', name: 'Round tubes and Epsom-salt pouch', short: 'Round tubes', color: '#D2493A', predicted: 21.6, skin: null, curve: null },
];

// A photo of the real prototype. Put the picture in public/prototype/ and write its name here,
// for example '/prototype/photo.jpg'. It then appears on the "Our prototype" slide.
export const PROTOTYPE_PHOTO = '';
