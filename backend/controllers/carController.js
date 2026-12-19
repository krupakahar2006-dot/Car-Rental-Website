const { readJsonFile } = require('../data/storage');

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
    const cars = readJsonFile('cars.json');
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
    const cars = readJsonFile('cars.json');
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

module.exports = {
  getCars,
  getCarById,
};
