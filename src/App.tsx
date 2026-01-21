import { useState } from 'react';
import { DropdownManager } from './components/DropdownManager';
import { Dropdown } from './components/Dropdown';
import './App.css';

interface City {
  id: string;
  name: string;
  country: string;
  population: number;
}

const cities = [
  'Київ',
  'Львів',
  'Одеса',
  'Харків',
  'Дніпро',
  'Запоріжжя',
  'Вінниця',
  'Полтава',
  'Черкаси',
  'Чернівці',
];

const europeanCities: City[] = [
  { id: '1', name: 'Kyiv', country: 'Ukraine', population: 2884000 },
  { id: '2', name: 'London', country: 'UK', population: 8982000 },
  { id: '3', name: 'Paris', country: 'France', population: 2161000 },
  { id: '4', name: 'Berlin', country: 'Germany', population: 3645000 },
  { id: '5', name: 'Madrid', country: 'Spain', population: 3223000 },
  { id: '6', name: 'Rome', country: 'Italy', population: 2873000 },
  { id: '7', name: 'Warsaw', country: 'Poland', population: 1790000 },
  { id: '8', name: 'Vienna', country: 'Austria', population: 1911000 },
  { id: '9', name: 'Prague', country: 'Czech Republic', population: 1309000 },
  { id: '10', name: 'Budapest', country: 'Hungary', population: 1752000 },
];

const searchCities = async (query: string): Promise<City[]> => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const lowerQuery = query.toLowerCase();
  return europeanCities.filter(
    (city) =>
      city.name.toLowerCase().includes(lowerQuery) ||
      city.country.toLowerCase().includes(lowerQuery)
  );
};

function App() {
  const [selected, setSelected] = useState<string | null>(null);
  const [asyncSelected, setAsyncSelected] = useState<City | null>(null);
  const [customSelected, setCustomSelected] = useState<City | null>(null);

  return (
    <DropdownManager>
      <div className="app">
        <header className="app-header">
          <h1>Dropdown Component</h1>
          <p className="app-subtitle">Reusable dropdown with search</p>
        </header>

        <div className="demo-section">
          <h2>Simple dropdown</h2>
          <p className="demo-description">Static list with search filter</p>
          <div className="demo-content">
            <Dropdown<string>
              items={cities}
              value={selected}
              onChange={setSelected}
              getItemKey={(city) => city}
              placeholder="Оберіть ваше місто"
              searchPlaceholder="Пошук міста..."
              emptyMessage="Міста не знайдено"
              className="demo-dropdown"
            />
            <div className="demo-output">
              <strong>Selected:</strong> {selected || 'None'}
            </div>
          </div>
        </div>

        <div className="demo-section">
          <h2>Async search</h2>
          <p className="demo-description">
            Type to search, results load with 500ms delay
          </p>
          <div className="demo-content">
            <Dropdown<City>
              onSearch={searchCities}
              value={asyncSelected}
              onChange={setAsyncSelected}
              getItemKey={(city) => city.id}
              placeholder="Search for a city..."
              searchPlaceholder="Type to search..."
              emptyMessage="No cities found"
              loadingMessage="Searching cities..."
              searchDebounceMs={300}
              renderItem={(city) => `${city.name}, ${city.country}`}
              renderValue={(city) =>
                city ? `${city.name}, ${city.country}` : null
              }
              className="demo-dropdown"
            />
            <div className="demo-output">
              <strong>Selected:</strong>{' '}
              {asyncSelected
                ? `${asyncSelected.name}, ${asyncSelected.country}`
                : 'None'}
            </div>
          </div>
        </div>

        <div className="demo-section">
          <h2>Custom rendering</h2>
          <p className="demo-description">
            Custom item display with population info
          </p>
          <div className="demo-content">
            <Dropdown<City>
              items={europeanCities}
              value={customSelected}
              onChange={setCustomSelected}
              getItemKey={(city) => city.id}
              placeholder="Select a city with custom styling..."
              searchPlaceholder="Search by name or country..."
              renderItem={(city) => (
                <div className="city-item">
                  <div className="city-item__name">{city.name}</div>
                  <div className="city-item__details">
                    {city.country} • {(city.population / 1000000).toFixed(1)}M
                    people
                  </div>
                </div>
              )}
              renderValue={(city) =>
                city ? (
                  <span>
                    <strong>{city.name}</strong> ({city.country})
                  </span>
                ) : (
                  <span>Select a city with custom styling...</span>
                )
              }
              className="demo-dropdown"
            />
            <div className="demo-output">
              <strong>Selected:</strong>{' '}
              {customSelected ? (
                <span>
                  {customSelected.name}, {customSelected.country} -{' '}
                  {customSelected.population.toLocaleString()} people
                </span>
              ) : (
                'None'
              )}
            </div>
          </div>
        </div>
      </div>
    </DropdownManager>
  );
}

export default App;
