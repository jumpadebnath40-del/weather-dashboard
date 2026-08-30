import axios from 'axios';

const API_KEY = process.env.REACT_APP_OPENWEATHER_API_KEY;
const BASE_URL = process.env.REACT_APP_OPENWEATHER_URL || 'https://api.openweathermap.org';
const UNITS = process.env.REACT_APP_UNITS || 'metric';

const weatherApi = axios.create({
  baseURL: BASE_URL,
  params: {
    appid: API_KEY,
    units: UNITS
  }
});

export const getCurrentWeather = async (lat, lon) => {
  try {
    const response = await weatherApi.get('/data/2.5/weather', {
      params: { lat, lon }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching current weather:', error);
    throw error;
  }
};

export const getForecast = async (lat, lon) => {
  try {
    const response = await weatherApi.get('/data/2.5/forecast', {
      params: { lat, lon }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching forecast:', error);
    throw error;
  }
};

export const getAirQuality = async (lat, lon) => {
  try {
    const response = await weatherApi.get('/data/2.5/air_pollution', {
      params: { lat, lon }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching air quality:', error);
    throw error;
  }
};

export const getUVIndex = async (lat, lon) => {
  try {
    const response = await weatherApi.get('/data/2.5/uvi', {
      params: { lat, lon }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching UV index:', error);
    throw error;
  }
};

export const searchCity = async (cityName) => {
  try {
    const response = await weatherApi.get('/geo/1.0/direct', {
      params: { q: cityName, limit: 5 }
    });
    return response.data;
  } catch (error) {
    console.error('Error searching city:', error);
    throw error;
  }
};

export const reverseGeocode = async (lat, lon) => {
  try {
    const response = await weatherApi.get('/geo/1.0/reverse', {
      params: { lat, lon, limit: 1 }
    });
    return response.data;
  } catch (error) {
    console.error('Error reverse geocoding:', error);
    throw error;
  }
};

export default weatherApi;
