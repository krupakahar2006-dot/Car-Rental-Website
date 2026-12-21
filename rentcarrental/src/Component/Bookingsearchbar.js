import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import search from '../assets/search_yellow.svg'
import clock from '../assets/clock.svg'
import calendar from '../assets/calendar.svg'
import aroow from '../assets/right-arrow-circle.svg'
import { searchCars } from '../services/api';
import '../styles/Bookingsearchbar.css'

const locationLabelMap = {
    imam: 'Tehran - Imam Khomeini Airport',
    mehrabad: 'Tehran - Mehrabad Airport',
    shadman: 'Tehran - Shadman St.',
    Ahmedabad: 'Ahmedabad',
    Surat: 'Surat',
};

function normalizeDateForInput(value) {
    return value.replace(/\//g, '-');
}

function openPicker(inputRef) {
    const input = inputRef.current;
    if (!input) return;
    if (typeof input.showPicker === 'function') {
        try {
            input.showPicker();
            return;
        } catch {
            // Fall through for iOS Safari / browsers where showPicker is restricted
        }
    }
    input.focus();
    if (typeof input.click === 'function') {
        try {
            input.click();
        } catch {
            // Ignore synthetic click restrictions
        }
    }
}

export function Bookingsearchbar() {
    const navigate = useNavigate();
    const pickupDateRef = useRef(null);
    const pickupTimeRef = useRef(null);
    const returnDateRef = useRef(null);
    const returnTimeRef = useRef(null);

    const [pickupLocation, setPickupLocation] = useState('imam');
    const [pickupDate, setPickupDate] = useState('2024-04-29');
    const [pickupTime, setPickupTime] = useState('07:00');
    const [returnDate, setReturnDate] = useState('2024-05-01');
    const [returnTime, setReturnTime] = useState('07:00');
    const [serviceType, setServiceType] = useState('Self-Drive Car Rental');
    const [validationMsg, setValidationMsg] = useState('');
    const [searching, setSearching] = useState(false);

    async function handleSearch(e) {
        e.preventDefault();
        setValidationMsg('');

        const formattedPickup = normalizeDateForInput(pickupDate.trim());
        const formattedReturn = normalizeDateForInput(returnDate.trim());

        if (!formattedPickup || !formattedReturn || !pickupTime.trim() || !returnTime.trim()) {
            setValidationMsg('Please complete all pickup and return date/time fields.');
            return;
        }

        if (formattedReturn < formattedPickup) {
            setValidationMsg('Return date must be on or after the pick-up date.');
            return;
        }

        const bookingPrefill = {
            serviceType,
            pickupLocation: locationLabelMap[pickupLocation] || pickupLocation,
            returnLocation: locationLabelMap[pickupLocation] || pickupLocation,
            pickupDate: formattedPickup,
            pickupTime: pickupTime.trim(),
            returnDate: formattedReturn,
            returnTime: returnTime.trim(),
        };

        try {
            setSearching(true);
            const matches = await searchCars(
                serviceType === 'Wedding Car Rental' ? 'Luxury' : ''
            );
            const targetCar = Array.isArray(matches) && matches.length > 0 ? matches[0] : null;
            const targetPath = targetCar ? `/car-details/${targetCar.id}` : '/car-details';
            navigate(targetPath, {
                state: {
                    carId: targetCar ? targetCar.id : 7,
                    bookingPrefill,
                },
            });
        } catch (err) {
            console.error('Booking search failed, falling back to car details:', err);
            navigate('/car-details', {
                state: {
                    carId: 7,
                    bookingPrefill,
                },
            });
        } finally {
            setSearching(false);
        }
    }

    function handlePickupDateChange(e) {
        setPickupDate(e.target.value);
        if (validationMsg) setValidationMsg('');
    }

    function handleReturnDateChange(e) {
        setReturnDate(e.target.value);
        if (validationMsg) setValidationMsg('');
    }

    function handlePickupTimeChange(e) {
        setPickupTime(e.target.value);
    }

    function handleReturnTimeChange(e) {
        setReturnTime(e.target.value);
    }

    function handleIconKeyDown(e, inputRef) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openPicker(inputRef);
        }
    }

    return (
        <>
            <section className="booking-wrapper">
                <div className="booking-card">
                    {/* Top Row: Category Pills & Info Link */}
                    <div className="booking-top-row">
                        <div className="booking-tabs">
                            <button
                                type="button"
                                className={`booking-button ${serviceType === 'Car Rental with Driver' ? 'active' : ''}`}
                                onClick={function () { setServiceType('Car Rental with Driver'); }}
                            >
                                Car Rental with Driver
                            </button>
                            <button
                                type="button"
                                className={`booking-button ${serviceType === 'Self-Drive Car Rental' ? 'active' : ''}`}
                                onClick={function () { setServiceType('Self-Drive Car Rental'); }}
                            >
                                Self-Drive Car Rental
                            </button>
                            <button
                                type="button"
                                className={`booking-button ${serviceType === 'Wedding Car Rental' ? 'active' : ''}`}
                                onClick={function () { setServiceType('Wedding Car Rental'); }}
                            >
                                Wedding Car Rental
                            </button>
                        </div>

                        <Link to="/car-details" className="booking-info-link">
                            More info about car reservation
                        </Link>
                    </div>

                    {/* Bottom Row: Search Inputs & Yellow Button */}
                    <form className="booking-form" onSubmit={handleSearch}>
                        <div className="booking-field location-field">
                            <label htmlFor="booking-pickup-location" className="field-label">
                                Pick-up Location <span><img src={aroow} className="arrow_icon" alt="aroow_icon" /></span>
                            </label>
                            <div className="field-input-box">
                                <select
                                    id="booking-pickup-location"
                                    name="pickupLocation"
                                    value={pickupLocation}
                                    onChange={function (e) { setPickupLocation(e.target.value); }}
                                    className="location-select"
                                >
                                    <option value="imam">Tehran - Imam Khomeini Airport</option>
                                    <option value="mehrabad">Tehran - Mehrabad Airport</option>
                                    <option value="shadman">Tehran - Shadman St.</option>
                                    <option value="Ahmedabad">Ahmedabad</option>
                                    <option value="Surat">Surat</option>
                                </select>
                            </div>
                        </div>

                        <div className="booking-field">
                            <label htmlFor="booking-pickup-date" className="field-label">
                                Pick-up Date <span><img src={aroow} className="arrow_icon" alt="aroow_icon" /></span>
                            </label>
                            <div className="field-input-box">
                                <span
                                    role="button"
                                    tabIndex={0}
                                    className="picker-icon-trigger"
                                    aria-label="Open pick-up date picker"
                                    onClick={function () { openPicker(pickupDateRef); }}
                                    onKeyDown={function (e) { handleIconKeyDown(e, pickupDateRef); }}
                                >
                                    <img src={calendar} className="field-icon" alt="calendar_icon" />
                                </span>
                                <input
                                    id="booking-pickup-date"
                                    name="pickupDate"
                                    ref={pickupDateRef}
                                    type="date"
                                    value={pickupDate}
                                    onChange={handlePickupDateChange}
                                    onClick={function () { openPicker(pickupDateRef); }}
                                />
                            </div>
                        </div>

                        <div className="booking-field">
                            <label htmlFor="booking-pickup-time" className="field-label">
                                Pick-up Time <span><img src={aroow} className="arrow_icon" alt="aroow_icon" /></span>
                            </label>
                            <div className="field-input-box">
                                <span
                                    role="button"
                                    tabIndex={0}
                                    className="picker-icon-trigger"
                                    aria-label="Open pick-up time picker"
                                    onClick={function () { openPicker(pickupTimeRef); }}
                                    onKeyDown={function (e) { handleIconKeyDown(e, pickupTimeRef); }}
                                >
                                    <img src={clock} className="field-icon" alt="clock_icon" />
                                </span>
                                <input
                                    id="booking-pickup-time"
                                    name="pickupTime"
                                    ref={pickupTimeRef}
                                    type="time"
                                    value={pickupTime}
                                    onChange={handlePickupTimeChange}
                                    onClick={function () { openPicker(pickupTimeRef); }}
                                />
                            </div>
                        </div>

                        <div className="booking-field">
                            <label htmlFor="booking-return-date" className="field-label">
                                Return Date <span><img src={aroow} className="arrow_icon" alt="arrow_icon" /></span>
                            </label>
                            <div className="field-input-box">
                                <span
                                    role="button"
                                    tabIndex={0}
                                    className="picker-icon-trigger"
                                    aria-label="Open return date picker"
                                    onClick={function () { openPicker(returnDateRef); }}
                                    onKeyDown={function (e) { handleIconKeyDown(e, returnDateRef); }}
                                >
                                    <img src={calendar} className="field-icon" alt="calendar_icon" />
                                </span>
                                <input
                                    id="booking-return-date"
                                    name="returnDate"
                                    ref={returnDateRef}
                                    type="date"
                                    value={returnDate}
                                    onChange={handleReturnDateChange}
                                    onClick={function () { openPicker(returnDateRef); }}
                                />
                            </div>
                        </div>

                        <div className="booking-field">
                            <label htmlFor="booking-return-time" className="field-label">
                                Return Time <span><img src={aroow} className="arrow_icon" alt="arrow_icon" /></span>
                            </label>
                            <div className="field-input-box">
                                <span
                                    role="button"
                                    tabIndex={0}
                                    className="picker-icon-trigger"
                                    aria-label="Open return time picker"
                                    onClick={function () { openPicker(returnTimeRef); }}
                                    onKeyDown={function (e) { handleIconKeyDown(e, returnTimeRef); }}
                                >
                                    <img src={clock} className="field-icon" alt="clock_icon" />
                                </span>
                                <input
                                    id="booking-return-time"
                                    name="returnTime"
                                    ref={returnTimeRef}
                                    type="time"
                                    value={returnTime}
                                    onChange={handleReturnTimeChange}
                                    onClick={function () { openPicker(returnTimeRef); }}
                                />
                            </div>
                        </div>

                        <button type="submit" className="booking-search-btn" disabled={searching}>
                            <img src={search} alt="search_icon" className="search-btn-icon" />
                            <span className="search-btn-text">{searching ? 'Searching...' : 'Search'}</span>
                        </button>
                    </form>

                    {validationMsg && (
                        <small className="d-block mt-2 text-danger" role="alert">
                            {validationMsg}
                        </small>
                    )}
                </div>
            </section>
        </>
    )
}
