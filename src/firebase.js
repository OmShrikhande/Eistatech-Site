import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: 'AIzaSyCwwbaLDaTLFzoeYkcqJ6kKD3oVp3IPtLo',
  authDomain: 'eistatech.firebaseapp.com',
  projectId: 'eistatech',
  storageBucket: 'eistatech.firebasestorage.app',
  messagingSenderId: '650233023831',
  appId: '1:650233023831:web:949d15db72498efa220212',
  measurementId: 'G-RH1L9J261G',
};

export const app = initializeApp(firebaseConfig);

export let analytics = null;

export const analyticsReady = isSupported()
  .then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
    return analytics;
  })
  .catch(() => null);
