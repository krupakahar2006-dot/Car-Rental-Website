import { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import mercedes_sedan from '../assets/mercedes_sedan.webp'
import 'bootstrap-icons/font/bootstrap-icons.css';
import mercedes_sedan_1 from '../assets/mercedes_rear_1.webp'
import mercedes_sedan_2 from '../assets/mercedes_rear_2.webp'
import mercedes_sedan_3 from '../assets/mercedes_rear_3.webp'
import mercedes_sedan_4 from '../assets/mercedes_rear_4.webp'
import mercedes_sedan_5 from '../assets/mercedes_rear_5.webp'
import car1 from '../assets/car1.webp';
import car2 from '../assets/car2.webp';
import car3 from '../assets/car3.webp';
import car4 from '../assets/car4.webp';
import car5 from '../assets/car5.webp';
import car6 from '../assets/car6.webp';
import '../styles/CarDetails.css'


import car_parts from '../assets/car-parts.svg'
import arrow_swap from '../assets/arrow_swap.svg'
import Vector from '../assets/Vector.svg'
import Fuel_icon from '../assets/Fuel_icon.svg'
import Capacity from '../assets/Capacity.svg'
import Steering from '../assets/Steering.svg'
import Model from '../assets/Model.svg'
import Avtar from '../assets/img2.webp'
import { createBooking, getCarById } from '../services/api';
import { resolveMediaUrl } from '../utils/imageUrl';

const carImageMap = {
    'mercedes_sedan.webp': mercedes_sedan,
    'mercedes_rear_1.webp': mercedes_sedan_1,
    'mercedes_rear_2.webp': mercedes_sedan_2,
    'mercedes_rear_3.webp': mercedes_sedan_3,
    'mercedes_rear_4.webp': mercedes_sedan_4,
    'mercedes_rear_5.webp': mercedes_sedan_5,
    'car1.webp': car1,
    'car2.webp': car2,
    'car3.webp': car3,
    'car4.webp': car4,
    'car5.webp': car5,
    'car6.webp': car6,
};

const defaultCar = {
    id: 7,
    name: 'Benz S500',
    rating: 4,
    price: '32,045,275',
    pricePerDay: 32045275,
    monthlyPrice: '28,500,000',
    minDriverAge: '25 Years',
    capacity: '4 Passengers',
    luggage: '2 large Bags',
    image: 'mercedes_sedan.webp',
    gallery: [
        'mercedes_sedan.webp',
        'mercedes_rear_1.webp',
        'mercedes_rear_2.webp',
        'mercedes_rear_3.webp',
        'mercedes_rear_4.webp',
        'mercedes_rear_5.webp',
    ],
    coverage: {
        price: { basic: '0', full: '32,045,275' },
        securityDeposit: { basic: '250,000,000', full: '250,000,000' },
        minorDamage: { basic: '250,000,000', full: '50,000,000' },
        majorDamage: { basic: '1,500,000,000', full: '500,000,000' },
        depreciation: { basic: 'In Full', full: 'Not Charged' },
        downtime: {
            basic: 'All days of downtime\nat rental price',
            full: 'Half of rental price\nMax 30 days',
        },
    },
    specs: {
        mileage: '12 km',
        transmission: 'Automatic',
        fuelType: 'Petrol',
        capacity: '4 Seats',
        steering: 'Hydraulic',
        model: '2014',
    },
    features: [
        'Air Conditioning',
        'Power Steering',
        'Bluetooth',
        'GPS Navigation',
        'Sunroof',
        'Airbags',
    ],
    aboutTitle: 'Benz S500 Car Rental',
    description:
        'Renting a Benz S500 offers a full-size luxury flagship sedan from Mercedes-Benz. The first generation of the S-Class was introduced in 1972. Although in prior years, the German manufacturer Mercedes-Benz included other luxury cars in its product lineup under different names, this generation of the S-Class made its public debut at the 2006 Detroit Auto Show. Currently, models of this car are available in the Otorent collection. The full electronic suspension system, which makes road bumps virtually unnoticeable, is one of the unique features of this vehicle. For this reason, it is an excellent choice for out-of-town trips and, due to its elegance,is also considered among luxury ceremonial vehicles.',
    review: {
        date: 'Mar 12, 2024',
        rating: '4.2',
        text: 'It was excellent! I highly recommend renting a car from you at least once.',
    },
};

const locationOptions = [
    'Tehran - Imam Khomeini Airport',
    'Tehran - Mehrabad Airport',
    'Tehran - Shadman St.',
    'Ahmedabad',
    'Surat',
];

const parseAmount = (value) => {
    if (typeof value === 'number' && !Number.isNaN(value)) return value;
    const cleaned = String(value || '0').replace(/[^\d.]/g, '');
    const parsed = Number(cleaned);
    return Number.isNaN(parsed) ? 0 : parsed;
};

const calculateRentalDays = (start, end) => {
    if (!start || !end) return 1;
    const startDate = new Date(start);
    const endDate = new Date(end);
    if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) return 1;
    const diffMs = endDate.getTime() - startDate.getTime();
    const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
};

export function Cardetail() {
    const location = useLocation();
    const params = useParams();
    const searchParams = new URLSearchParams(location.search);
    const requestedCarId = params.id || location.state?.carId || searchParams.get('id') || 7;
    const prefill = location.state?.bookingPrefill || {};

    const [car, setCar] = useState(defaultCar);
    const [activeSlideIndex, setActiveSlideIndex] = useState(0);
    const [rentalType, setRentalType] = useState('Daily Rental');
    const [serviceType, setServiceType] = useState(prefill.serviceType || 'Self-Drive Car Rental');
    const [pickupLocation, setPickupLocation] = useState(prefill.pickupLocation || '');
    const [returnLocation, setReturnLocation] = useState(prefill.returnLocation || prefill.pickupLocation || '');
    const [pickupDate, setPickupDate] = useState(prefill.pickupDate || '');
    const [pickupTime, setPickupTime] = useState(prefill.pickupTime || '');
    const [returnDate, setReturnDate] = useState(prefill.returnDate || '');
    const [returnTime, setReturnTime] = useState(prefill.returnTime || '');
    const [deliveryOption, setDeliveryOption] = useState('Self Pickup');
    const [insuranceType, setInsuranceType] = useState('Basic Insurance');
    const [customerName, setCustomerName] = useState('');
    const [customerPhone, setCustomerPhone] = useState('');
    const [customerEmail, setCustomerEmail] = useState('');
    const [confirmedBooking, setConfirmedBooking] = useState(null);
    const [bookingStatus, setBookingStatus] = useState({ type: '', message: '' });
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (location.state?.bookingPrefill) {
            const nextPrefill = location.state.bookingPrefill;
            if (nextPrefill.serviceType) setServiceType(nextPrefill.serviceType);
            if (nextPrefill.pickupLocation) setPickupLocation(nextPrefill.pickupLocation);
            if (nextPrefill.returnLocation || nextPrefill.pickupLocation) {
                setReturnLocation(nextPrefill.returnLocation || nextPrefill.pickupLocation);
            }
            if (nextPrefill.pickupDate) setPickupDate(nextPrefill.pickupDate);
            if (nextPrefill.pickupTime) setPickupTime(nextPrefill.pickupTime);
            if (nextPrefill.returnDate) setReturnDate(nextPrefill.returnDate);
            if (nextPrefill.returnTime) setReturnTime(nextPrefill.returnTime);
        }
    }, [location.state]);

    useEffect(() => {
        let isMounted = true;
        getCarById(requestedCarId)
            .then((data) => {
                if (!isMounted || !data || !data.name) return;
                const nextGallery =
                    Array.isArray(data.gallery) && data.gallery.length > 0
                        ? data.gallery
                        : [data.image || defaultCar.image];
                setCar({
                    ...defaultCar,
                    ...data,
                    coverage: data.coverage || defaultCar.coverage,
                    specs: { ...defaultCar.specs, ...(data.specs || {}) },
                    features: data.features || defaultCar.features,
                    gallery: nextGallery,
                    review: data.review || defaultCar.review,
                });
                setActiveSlideIndex(0);
            })
            .catch(() => {
                // Keep default Benz S500 details if backend is unreachable
            });

        return () => {
            isMounted = false;
        };
    }, [requestedCarId]);

    const coverage = car.coverage || defaultCar.coverage;
    const downtimeBasicLines = (coverage.downtime?.basic || '').split('\n');
    const downtimeFullLines = (coverage.downtime?.full || '').split('\n');
    const galleryImages =
        Array.isArray(car.gallery) && car.gallery.length > 0
            ? car.gallery
            : defaultCar.gallery;
    const safeSlideIndex = activeSlideIndex % galleryImages.length;
    const activeImage = resolveMediaUrl(
        galleryImages[safeSlideIndex],
        carImageMap,
        resolveMediaUrl(car.image, carImageMap, mercedes_sedan)
    );
    const features = car.features || defaultCar.features;

    const rentalDays = calculateRentalDays(pickupDate, returnDate);
    const ratePerDay =
        rentalType === 'Monthly Rental'
            ? parseAmount(car.monthlyPrice || car.price)
            : parseAmount(car.pricePerDay || car.price);
    const insuranceCost =
        insuranceType === 'Full Insurance'
            ? parseAmount(coverage.price?.full)
            : parseAmount(coverage.price?.basic);
    const estimatedTotal = ratePerDay * rentalDays + insuranceCost;

    const handlePrevSlide = () => {
        setActiveSlideIndex((prev) =>
            prev === 0 ? galleryImages.length - 1 : prev - 1
        );
    };

    const handleNextSlide = () => {
        setActiveSlideIndex((prev) =>
            prev === galleryImages.length - 1 ? 0 : prev + 1
        );
    };

    const handleBookingSubmit = async () => {
        if (!pickupLocation || !pickupDate || !returnDate) {
            setBookingStatus({
                type: 'error',
                message: 'Please select pickup location, pickup date, and return date.',
            });
            return;
        }

        if (!customerName.trim() || !customerPhone.trim() || !customerEmail.trim()) {
            setBookingStatus({
                type: 'error',
                message: 'Please enter your full name, phone number, and email address.',
            });
            return;
        }

        if (returnDate < pickupDate) {
            setBookingStatus({
                type: 'error',
                message: 'Return date must be on or after the pickup date.',
            });
            return;
        }

        try {
            setSubmitting(true);
            setBookingStatus({ type: '', message: '' });
            const result = await createBooking({
                carId: car.id,
                carName: car.name,
                rentalType,
                serviceType,
                pickupLocation,
                returnLocation: returnLocation || pickupLocation,
                pickupDate,
                pickupTime,
                returnDate,
                returnTime,
                deliveryOption,
                insuranceType,
                rentalDays,
                estimatedTotal,
                customer: {
                    name: customerName.trim(),
                    phone: customerPhone.trim(),
                    email: customerEmail.trim(),
                },
            });
            setConfirmedBooking(result.booking || {
                confirmationId: result.confirmationId,
                carName: car.name,
                pickupDate,
                returnDate,
                rentalDays,
                estimatedTotal,
            });
            setBookingStatus({
                type: 'success',
                message: `Confirmed: ${result.confirmationId}`,
            });
        } catch (err) {
            console.error('Booking submission failed:', err);
            setBookingStatus({
                type: 'error',
                message: err.message || 'Could not submit booking. Please try again.',
            });
        } finally {
            setSubmitting(false);
        }
    };

    const renderStars = (rating = 4) => {
        const filled = Math.round(rating);
        return [1, 2, 3, 4, 5].map((num) => (
            <span
                key={num}
                className={`star ${num <= filled ? 'filled' : 'empty'}`}
            >
                {num <= filled ? '★' : '☆'}
            </span>
        ));
    };

    return (
        <>
            <div className="container car-details-page">
                <div className="row">

                    {/* LEFT SECTION - BOOKING FORM */}
                    <div className="col-lg-4 col-md-5">
                        <div className="booking-card">

                            <h5>Reservation Details</h5>

                            <div className="booking-tabs">
                                <button
                                    type="button"
                                    className={`Car-Booking-Butoon ${rentalType === 'Daily Rental' ? 'active' : ''}`}
                                    onClick={() => setRentalType('Daily Rental')}
                                >
                                    Daily Rental
                                </button>
                                <button
                                    type="button"
                                    className={`Car-Booking-Butoon ${rentalType === 'Monthly Rental' ? 'active' : ''}`}
                                    onClick={() => setRentalType('Monthly Rental')}
                                >
                                    Monthly Rental
                                </button>
                            </div>

                            <label htmlFor="pdp-pickup-location">Pickup Location</label>
                            <select
                                id="pdp-pickup-location"
                                name="pickupLocation"
                                className="form-select"
                                value={pickupLocation}
                                onChange={(e) => setPickupLocation(e.target.value)}
                            >
                                <option value="">Select Pickup Location</option>
                                {locationOptions.map((loc) => (
                                    <option key={loc} value={loc}>{loc}</option>
                                ))}
                            </select>

                            <label htmlFor="pdp-return-location">Return Location</label>
                            <select
                                id="pdp-return-location"
                                name="returnLocation"
                                className="form-select"
                                value={returnLocation}
                                onChange={(e) => setReturnLocation(e.target.value)}
                            >
                                <option value="">Select Return Location</option>
                                {locationOptions.map((loc) => (
                                    <option key={loc} value={loc}>{loc}</option>
                                ))}
                            </select>

                            <label htmlFor="pdp-pickup-date">Pickup Date</label>
                            <input
                                id="pdp-pickup-date"
                                name="pickupDate"
                                type="date"
                                className="form-control"
                                value={pickupDate}
                                onChange={(e) => setPickupDate(e.target.value)}
                            />

                            <label htmlFor="pdp-pickup-time">Pickup Time</label>
                            <input
                                id="pdp-pickup-time"
                                name="pickupTime"
                                type="time"
                                className="form-control"
                                value={pickupTime}
                                onChange={(e) => setPickupTime(e.target.value)}
                            />

                            <label htmlFor="pdp-return-date">Return Date</label>
                            <input
                                id="pdp-return-date"
                                name="returnDate"
                                type="date"
                                className="form-control"
                                value={returnDate}
                                onChange={(e) => setReturnDate(e.target.value)}
                            />

                            <label htmlFor="pdp-return-time">Return Time</label>
                            <input
                                id="pdp-return-time"
                                name="returnTime"
                                type="time"
                                className="form-control"
                                value={returnTime}
                                onChange={(e) => setReturnTime(e.target.value)}
                            />

                            <div className="booking-option">
                                <label htmlFor="delivery-self-pickup">
                                    <input
                                        id="delivery-self-pickup"
                                        type="radio"
                                        name="delivery"
                                        checked={deliveryOption === 'Self Pickup'}
                                        onChange={() => setDeliveryOption('Self Pickup')}
                                    />
                                    Self Pickup
                                </label>

                                <label htmlFor="delivery-home-delivery">
                                    <input
                                        id="delivery-home-delivery"
                                        type="radio"
                                        name="delivery"
                                        checked={deliveryOption === 'Home Delivery'}
                                        onChange={() => setDeliveryOption('Home Delivery')}
                                    />
                                    Home Delivery
                                </label>
                            </div>

                            <label htmlFor="pdp-customer-name">Full Name</label>
                            <input
                                id="pdp-customer-name"
                                name="customerName"
                                type="text"
                                className="form-control"
                                placeholder="e.g. Ali Rezaei"
                                value={customerName}
                                onChange={(e) => setCustomerName(e.target.value)}
                            />

                            <label htmlFor="pdp-customer-phone">Phone Number</label>
                            <input
                                id="pdp-customer-phone"
                                name="customerPhone"
                                type="tel"
                                className="form-control"
                                placeholder="09xx xxx xxxx"
                                value={customerPhone}
                                onChange={(e) => setCustomerPhone(e.target.value)}
                            />

                            <label htmlFor="pdp-customer-email">Email</label>
                            <input
                                id="pdp-customer-email"
                                name="customerEmail"
                                type="email"
                                className="form-control"
                                placeholder="name@example.com"
                                value={customerEmail}
                                onChange={(e) => setCustomerEmail(e.target.value)}
                            />

                            <div className="reservation-summary">
                                <div className="summary-row">
                                    <span>Vehicle</span>
                                    <strong>{car.shortName || car.name}</strong>
                                </div>
                                <div className="summary-row">
                                    <span>Service</span>
                                    <strong>{serviceType}</strong>
                                </div>
                                <div className="summary-row">
                                    <span>Duration</span>
                                    <strong>{rentalDays} {rentalDays === 1 ? 'Day' : 'Days'}</strong>
                                </div>
                                <div className="summary-row">
                                    <span>Insurance</span>
                                    <strong>{insuranceType}</strong>
                                </div>
                                <div className="summary-row summary-total">
                                    <span>Estimated Total</span>
                                    <strong>{estimatedTotal.toLocaleString()}</strong>
                                </div>
                            </div>

                            <button
                                type="button"
                                className="booking-btn"
                                onClick={handleBookingSubmit}
                                disabled={submitting}
                            >
                                {submitting
                                    ? 'Submitting...'
                                    : bookingStatus.type === 'success'
                                        ? bookingStatus.message
                                        : 'Book This Car'}
                            </button>

                            {confirmedBooking && (
                                <div className="booking-confirmation-card" role="status">
                                    <strong>Booking Confirmed</strong>
                                    <span>ID: {confirmedBooking.confirmationId}</span>
                                    <span>{confirmedBooking.carName}</span>
                                    <span>
                                        {confirmedBooking.pickupDate} → {confirmedBooking.returnDate} ({confirmedBooking.rentalDays} {confirmedBooking.rentalDays === 1 ? 'day' : 'days'})
                                    </span>
                                    <span>Total: {Number(confirmedBooking.estimatedTotal || 0).toLocaleString()}</span>
                                </div>
                            )}

                            {bookingStatus.type === 'error' && (
                                <small className="d-block mt-2 text-danger" role="alert">
                                    {bookingStatus.message}
                                </small>
                            )}

                        </div>
                    </div>


                    {/* RIGHT SECTION - CAR DETAILS */}
                    <div className="col-lg-8 col-md-7">

                        {/* CAR HEADER */}
                        <div className="detail-card">
                            <div className="car-main-div">
                                <h5 className="coverage-title">{car.name}</h5>

                                <div className="car-rating ">
                                    {renderStars(car.rating)}
                                </div>
                            </div>

                            <div className="title-line">
                                <span></span>
                            </div>

                            {/* Car Information */}
                            <div className="car-header-info">

                                {/* Driver Age */}
                                <div className="car-info-item">
                                    <div className="car-check">
                                        <i className="bi bi-check"></i>
                                    </div>

                                    <span>
                                        Min. Driver Age: {car.minDriverAge}
                                    </span>
                                </div>

                                {/* Capacity */}
                                <div className="car-info-item">
                                    <div className="car-check">
                                        <i className="bi bi-check"></i>
                                    </div>

                                    <span>
                                        Capacity: {car.capacity}
                                    </span>
                                </div>

                                {/* Luggage */}
                                <div className="car-info-item">
                                    <div className="car-check">
                                        <i className="bi bi-check"></i>
                                    </div>

                                    <span>
                                        Luggage: {car.luggage}
                                    </span>
                                </div>

                            </div>
                        </div>


                        {/* CAR IMAGE GALLERY CAROUSEL */}
                        <div className="detail-card car-gallery">
                            <div className="car-carousel-stage">
                                <button
                                    type="button"
                                    className="carousel-nav-btn carousel-prev"
                                    onClick={handlePrevSlide}
                                    aria-label="Previous car image"
                                >
                                    <i className="bi bi-chevron-left"></i>
                                </button>

                                <img
                                    src={activeImage}
                                    className="main-car-img"
                                    alt={`${car.name} view ${safeSlideIndex + 1}`}
                                    onError={function (e) {
                                        e.currentTarget.onerror = null;
                                        e.currentTarget.src = mercedes_sedan;
                                    }}
                                />

                                <button
                                    type="button"
                                    className="carousel-nav-btn carousel-next"
                                    onClick={handleNextSlide}
                                    aria-label="Next car image"
                                >
                                    <i className="bi bi-chevron-right"></i>
                                </button>

                                <span className="carousel-counter">
                                    {safeSlideIndex + 1} / {galleryImages.length}
                                </span>
                            </div>

                            <div className="car-thumbnails">
                                {galleryImages.map((imgName, idx) => (
                                    <img
                                        key={`${imgName}-${idx}`}
                                        src={resolveMediaUrl(imgName, carImageMap, mercedes_sedan_1)}
                                        alt={`${car.name} thumbnail ${idx + 1}`}
                                        className={idx === safeSlideIndex ? 'active-thumb' : ''}
                                        onClick={() => setActiveSlideIndex(idx)}
                                        onError={function (e) {
                                            e.currentTarget.onerror = null;
                                            e.currentTarget.src = mercedes_sedan_1;
                                        }}
                                    />
                                ))}
                            </div>

                        </div>

                        {/* car Coverage Options */}
                        <div className="detail-card">

                            <h5 className="coverage-title">Coverage Options</h5>

                            <div className="title-line">
                                <span></span>
                            </div>

                            <div className="coverage-table">

                                {/* Header */}
                                <div className="coverage-row coverage-header">
                                    <div>Feature</div>

                                    <div>
                                        <label htmlFor="insurance-basic" className="insurance-option">
                                            <input
                                                id="insurance-basic"
                                                type="radio"
                                                name="insurance"
                                                checked={insuranceType === 'Basic Insurance'}
                                                onChange={() => setInsuranceType('Basic Insurance')}
                                            />
                                            Basic Insurance
                                        </label>
                                    </div>

                                    <div>
                                        <label htmlFor="insurance-full" className="insurance-option">
                                            <input
                                                id="insurance-full"
                                                type="radio"
                                                name="insurance"
                                                checked={insuranceType === 'Full Insurance'}
                                                onChange={() => setInsuranceType('Full Insurance')}
                                            />
                                            Full Insurance
                                        </label>
                                    </div>
                                </div>

                                {/* Price */}
                                <div className="coverage-row">
                                    <div>Price</div>
                                    <div>{coverage.price.basic}</div>
                                    <div>{coverage.price.full}</div>
                                </div>

                                {/* Security Deposit */}
                                <div className="coverage-row">
                                    <div>Security Deposit</div>
                                    <div>{coverage.securityDeposit.basic}</div>
                                    <div>{coverage.securityDeposit.full}</div>
                                </div>

                                {/* Minor Damage */}
                                <div className="coverage-row">
                                    <div>Max Minor Damage Liability</div>
                                    <div>{coverage.minorDamage.basic}</div>
                                    <div>{coverage.minorDamage.full}</div>
                                </div>

                                {/* Major Damage */}
                                <div className="coverage-row">
                                    <div>Max Major Damage Liability</div>
                                    <div>{coverage.majorDamage.basic}</div>
                                    <div>{coverage.majorDamage.full}</div>
                                </div>

                                {/* Depreciation */}
                                <div className="coverage-row">
                                    <div>Car Depreciation in Accident</div>
                                    <div>{coverage.depreciation.basic}</div>
                                    <div>{coverage.depreciation.full}</div>
                                </div>

                                {/* Downtime */}
                                <div className="coverage-row last-row">
                                    <div>Car Downtime / Off-road Fee</div>
                                    <div>{downtimeBasicLines[0]}<br />{downtimeBasicLines[1]}</div>
                                    <div>{downtimeFullLines[0]}<br />{downtimeFullLines[1]}</div>
                                </div>

                            </div>
                        </div>


                        {/* CAR SPECIFICATIONS */}
                        <div className="detail-card">

                            <h5 className="coverage-title">Specifications</h5>

                            <div className="title-line">
                                <span></span>
                            </div>

                            <div className="row specifications-grid">

                                {/* Mileage */}
                                <div className="col-lg-4 col-md-6 col-12">
                                    <div className="specification-item">
                                        <div className="specification-icon">
                                            <img src={car_parts} alt='car parts' />
                                        </div>
                                        <div className="specification-info">
                                            <h5>Mileage</h5>
                                            <p>{car.specs.mileage}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Transmission */}
                                <div className="col-lg-4 col-md-6 col-12">
                                    <div className="specification-item">
                                        <div className="specification-icon">
                                            <img src={Vector} alt='car transmission' />
                                        </div>
                                        <div className="specification-info">
                                            <h5>Transmission</h5>
                                            <p>{car.specs.transmission}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Fuel Type */}
                                <div className="col-lg-4 col-md-6 col-12">
                                    <div className="specification-item">
                                        <div className="specification-icon">
                                            <img src={Fuel_icon} alt='car fuel' />
                                        </div>
                                        <div className="specification-info">
                                            <h5>Fuel Type</h5>
                                            <p>{car.specs.fuelType}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Capacity */}
                                <div className="col-lg-4 col-md-6 col-12">
                                    <div className="specification-item">
                                        <div className="specification-icon">
                                            <img src={Capacity} alt='car capacity' />
                                        </div>
                                        <div className="specification-info">
                                            <h5>Capacity</h5>
                                            <p>{car.specs.capacity}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Steering */}
                                <div className="col-lg-4 col-md-6 col-12">
                                    <div className="specification-item">
                                        <div className="specification-icon">
                                            <img src={Steering} alt='car steering' />
                                        </div>
                                        <div className="specification-info">
                                            <h5>Steering</h5>
                                            <p>{car.specs.steering}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Model */}
                                <div className="col-lg-4 col-md-6 col-12">
                                    <div className="specification-item">
                                        <div className="specification-icon">
                                            <img src={Model} alt='car modle' />
                                        </div>
                                        <div className="specification-info">
                                            <h5>Model</h5>
                                            <p>{car.specs.model}</p>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* FEATURES */}
                        <div className="detail-card">

                            <h5 className="coverage-title">Features</h5>

                            <div className="title-line">
                                <span></span>
                            </div>

                            <div className="row features-list">

                                {features.map((feature, idx) => (
                                    <div className="col-md-4 col-12" key={idx}>
                                        <div className="feature-item">
                                            <div className="feature-icon">
                                                <img src={arrow_swap} alt="Feature icon" />
                                            </div>
                                            <p>{feature}</p>
                                        </div>
                                    </div>
                                ))}

                            </div>
                        </div>


                        {/* ABOUT CAR */}
                        <div className="detail-card">
                            <h5 className="coverage-title">About This Car</h5>

                            <div className="title-line">
                                <span></span>
                            </div>

                            <h4 className="ABOUT-title">{car.aboutTitle || `${car.name} Car Rental`}</h4>
                            <p className="description">
                                {car.description}
                            </p>
                        </div>



                        {/* REVIEWS */}
                        <div className="detail-card">

                            <h5 className="coverage-title">Reviews</h5>

                            <div className="title-line">
                                <span></span>
                            </div>

                            <div className="review-box">

                                <div className="review-header">

                                    <div className="review-user">
                                        <div className="review-avatar">
                                            <img src={Avtar} alt="User avatar"></img>
                                        </div>

                                        <span className="review-date">
                                            {car.review?.date || 'Mar 12, 2024'}
                                        </span>
                                    </div>

                                    <div className="review-rating">
                                        <span>{car.review?.rating || '4.2'}</span>
                                        <i className="bi bi-star-fill"></i>
                                    </div>

                                </div>

                                <p className="review-text">
                                    {car.review?.text || 'It was excellent! I highly recommend renting a car from you at least once.'}
                                </p>

                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
