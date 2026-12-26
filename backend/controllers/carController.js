const fs = require('fs');
const path = require('path');

const CARS_FILE = path.join(__dirname, '..', 'data', 'cars.json');

const readCars = () => {
  if (!fs.existsSync(CARS_FILE)) {
    fs.writeFileSync(CARS_FILE, '[]\n', 'utf-8');
    return [];
  }
  const raw = fs.readFileSync(CARS_FILE, 'utf-8').trim();
  if (!raw) return [];
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : [];
};

const writeCars = (cars) => {
  fs.writeFileSync(CARS_FILE, `${JSON.stringify(cars, null, 2)}\n`, 'utf-8');
};

const matchesSearch = (car, query) => {
  const term = query.trim().toLowerCase();
  if (!term) return true;

  const specValues = car.specs ? Object.values(car.specs).join(' ') : '';
  const categoryList = Array.isArray(car.categories) ? car.categories.join(' ') : '';
  const featuresList = Array.isArray(car.features) ? car.features.join(' ') : '';

  const haystack = [
    car.name,
    car.shortName,
    car.brand,
    car.model,
    car.category,
    categoryList,
    specValues,
    featuresList,
    car.description,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  return haystack.includes(term);
};

const getCars = (req, res) => {
  try {
    const cars = readCars();
    const { category, search, includeAll } = req.query;

    let result = includeAll === 'true' || (search && search.trim())
      ? cars
      : cars.filter((car) => car.featured);

    if (category && category.toLowerCase() !== 'all') {
      const normalized = category.toLowerCase();
      result = result.filter(
        (car) =>
          (car.category && car.category.toLowerCase() === normalized) ||
          (Array.isArray(car.categories) &&
            car.categories.some((cat) => cat.toLowerCase() === normalized))
      );
    }

    if (search && search.trim()) {
      result = result.filter((car) => matchesSearch(car, search));
    }

    res.status(200).json(result);
  } catch (error) {
    console.error('Error fetching cars:', error);
    res.status(500).json({ message: 'Failed to load cars' });
  }
};

const getCarById = (req, res) => {
  try {
    const cars = readCars();
    const { id } = req.params;

    const car = cars.find(
      (item) => String(item.id) === String(id) || item.slug === String(id).toLowerCase()
    );

    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    return res.status(200).json(car);
  } catch (error) {
    console.error('Error fetching car details:', error);
    return res.status(500).json({ message: 'Failed to load car details' });
  }
};

const createCar = (req, res) => {
  try {
    const {
      name,
      brand,
      model,
      category,
      price,
      deposit,
      status,
      image,
      description,
    } = req.body || {};

    if (!name || !category || !price) {
      return res.status(400).json({
        success: false,
        message: 'Name, category, and price are required.',
      });
    }

    const cars = readCars();
    const nextId = cars.reduce((max, c) => Math.max(max, Number(c.id) || 0), 0) + 1;
    const cleanName = String(name).trim();
    const cleanCategory = String(category).trim();
    const cleanPrice = String(price).trim();
    const numericPrice = Number(cleanPrice.replace(/[^\d.]/g, '')) || 0;
    const cleanImage = String(image || 'car1.webp').trim().replace(/\\/g, '/');

    const newCar = {
      id: nextId,
      slug: cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + `-${nextId}`,
      brand: String(brand || cleanName.split(' ')[0] || 'AutoRent').trim(),
      name: cleanName,
      shortName: cleanName.replace(/\s+for rent$/i, ''),
      model: String(model || new Date().getFullYear()).trim(),
      price: cleanPrice,
      pricePerDay: numericPrice,
      dailyLabel: '1 to 30 days:',
      monthlyPrice: cleanPrice,
      monthlyLabel: '1 to 30 days:',
      deposit: String(deposit || '80 Million Tomans').trim(),
      status: String(status || 'Available').trim(),
      image: cleanImage,
      gallery: [cleanImage],
      category: cleanCategory,
      categories: [cleanCategory],
      featured: true,
      rating: 4,
      minDriverAge: '25 Years',
      capacity: '4 Passengers',
      luggage: '2 large Bags',
      specs: {
        mileage: '12 km',
        transmission: 'Automatic',
        fuelType: 'Petrol',
        capacity: '4 Seats',
        steering: 'Hydraulic',
        model: String(model || new Date().getFullYear()).trim(),
      },
      features: [
        'Air Conditioning',
        'Power Steering',
        'Bluetooth',
        'GPS Navigation',
        'Airbags',
      ],
      aboutTitle: `${cleanName} Details`,
      description: String(description || `${cleanName} available for rent at AutoRent.`).trim(),
    };

    cars.push(newCar);
    writeCars(cars);

    return res.status(201).json({
      success: true,
      message: 'Car added successfully.',
      car: newCar,
    });
  } catch (error) {
    console.error('Error creating car:', error);
    return res.status(500).json({ success: false, message: 'Failed to add car.' });
  }
};

const updateCar = (req, res) => {
  try {
    const { id } = req.params;
    const cars = readCars();
    const index = cars.findIndex((item) => String(item.id) === String(id));

    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Car not found.' });
    }

    const existing = cars[index];
    const {
      name,
      brand,
      model,
      category,
      price,
      deposit,
      status,
      image,
      description,
      featured,
    } = req.body || {};

    const updatedName = name !== undefined ? String(name).trim() : existing.name;
    const updatedCategory = category !== undefined ? String(category).trim() : existing.category;
    const updatedPrice = price !== undefined ? String(price).trim() : existing.price;
    const updatedImage = image !== undefined ? String(image).trim().replace(/\\/g, '/') : existing.image;
    const numericPrice = Number(updatedPrice.replace(/[^\d.]/g, '')) || existing.pricePerDay || 0;

    const updatedCar = {
      ...existing,
      name: updatedName,
      shortName: name !== undefined ? updatedName.replace(/\s+for rent$/i, '') : existing.shortName,
      brand: brand !== undefined ? String(brand).trim() : existing.brand,
      model: model !== undefined ? String(model).trim() : existing.model,
      category: updatedCategory,
      categories: Array.from(new Set([updatedCategory, ...(Array.isArray(existing.categories) ? existing.categories.filter((c) => c === 'Popular' && updatedCategory === 'Popular') : [])])),
      price: updatedPrice,
      pricePerDay: numericPrice,
      deposit: deposit !== undefined ? String(deposit).trim() : existing.deposit,
      status: status !== undefined ? String(status).trim() : (existing.status || 'Available'),
      image: updatedImage,
      description: description !== undefined ? String(description).trim() : existing.description,
      featured: featured !== undefined ? Boolean(featured) : existing.featured,
    };

    cars[index] = updatedCar;
    writeCars(cars);

    return res.status(200).json({
      success: true,
      message: 'Car updated successfully.',
      car: updatedCar,
    });
  } catch (error) {
    console.error('Error updating car:', error);
    return res.status(500).json({ success: false, message: 'Failed to update car.' });
  }
};

const deleteCar = (req, res) => {
  try {
    const { id } = req.params;
    const cars = readCars();
    const index = cars.findIndex((item) => String(item.id) === String(id));

    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Car not found.' });
    }

    const [removed] = cars.splice(index, 1);
    writeCars(cars);

    return res.status(200).json({
      success: true,
      message: 'Car deleted successfully.',
      car: removed,
    });
  } catch (error) {
    console.error('Error deleting car:', error);
    return res.status(500).json({ success: false, message: 'Failed to delete car.' });
  }
};

module.exports = {
  getCars,
  getCarById,
  createCar,
  updateCar,
  deleteCar,
};
