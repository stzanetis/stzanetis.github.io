export type DIYProject = {
  id: number;
  title: string;
  description: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  date: string;
  image: string;
  instructablesUrl?: string;
  filesUrl?: string;
  components: string[];
};

export const diyProjects: DIYProject[] = [
  {
    id: 1,
    title: 'Smart Home Automation Hub',
    description: 'Arduino-based home automation system with WiFi connectivity, mobile app control, and voice commands. Controls lights, temperature, and security.',
    category: 'IoT / Smart Home',
    difficulty: 'Intermediate',
    duration: '2 weeks',
    date: '2024-08-15',
    image: 'https://via.placeholder.com/400x250/059669/ffffff?text=Smart+Home+Hub',
    instructablesUrl: 'https://instructables.com/smart-home-automation-hub',
    filesUrl: 'https://github.com/username/smart-home-files',
    components: ['Arduino Uno', 'ESP8266', 'Relay Module', 'Temperature Sensor', 'LCD Display']
  },
  {
    id: 2,
    title: 'Weather Station with Data Logging',
    description: 'Comprehensive weather monitoring system with sensors for temperature, humidity, pressure, and wind. Data logged to SD card and cloud.',
    category: 'IoT / Weather',
    difficulty: 'Advanced',
    duration: '3 weeks',
    date: '2024-07-20',
    image: 'https://via.placeholder.com/400x250/0891b2/ffffff?text=Weather+Station',
    instructablesUrl: 'https://instructables.com/diy-weather-station',
    filesUrl: 'https://github.com/username/weather-station',
    components: ['Raspberry Pi', 'DHT22', 'BMP280', 'Anemometer', 'Solar Panel', 'SD Card Module']
  },
  {
    id: 3,
    title: 'LED Matrix Display Clock',
    description: 'Programmable LED matrix displaying time, weather, and notifications. Features custom animations and WiFi sync.',
    category: 'Electronics / Display',
    difficulty: 'Beginner',
    duration: '1 week',
    date: '2024-06-10',
    image: 'https://via.placeholder.com/400x250/7c3aed/ffffff?text=LED+Matrix+Clock',
    instructablesUrl: 'https://instructables.com/led-matrix-clock',
    filesUrl: 'https://github.com/username/led-matrix-clock',
    components: ['ESP32', '32x8 LED Matrix', 'Real-time Clock Module', '3D Printed Case']
  },
  {
    id: 4,
    title: 'Automated Plant Watering System',
    description: 'Smart irrigation system with soil moisture sensors, pump control, and mobile notifications. Perfect for vacation plant care.',
    category: 'IoT / Agriculture',
    difficulty: 'Intermediate',
    duration: '10 days',
    date: '2024-05-25',
    image: 'https://via.placeholder.com/400x250/dc2626/ffffff?text=Plant+Watering',
    instructablesUrl: 'https://instructables.com/automated-plant-watering',
    filesUrl: 'https://github.com/username/plant-watering-system',
    components: ['Arduino Nano', 'Soil Moisture Sensor', 'Water Pump', 'Relay', 'WiFi Module']
  },
  {
    id: 5,
    title: 'Bluetooth Speaker with Visualizer',
    description: 'Custom Bluetooth speaker with real-time audio visualization using LED strips. Features touch controls and bass boost.',
    category: 'Audio / Electronics',
    difficulty: 'Advanced',
    duration: '2 weeks',
    date: '2024-04-12',
    image: 'https://via.placeholder.com/400x250/374151/ffffff?text=BT+Speaker',
    instructablesUrl: 'https://instructables.com/bluetooth-speaker-visualizer',
    filesUrl: 'https://github.com/username/bt-speaker-visualizer',
    components: ['ESP32', 'Bluetooth Module', 'Amplifier', 'Speakers', 'WS2812B LEDs', 'Wooden Enclosure']
  },
  {
    id: 6,
    title: 'Security Camera with Motion Detection',
    description: 'DIY security camera system with motion detection, night vision, and remote monitoring via web interface.',
    category: 'IoT / Security',
    difficulty: 'Advanced',
    duration: '3 weeks',
    date: '2024-03-18',
    image: 'https://via.placeholder.com/400x250/059669/ffffff?text=Security+Camera',
    instructablesUrl: 'https://instructables.com/diy-security-camera',
    filesUrl: 'https://github.com/username/security-camera',
    components: ['Raspberry Pi 4', 'Pi Camera', 'PIR Sensor', 'IR LEDs', 'Weatherproof Case']
  }
];
