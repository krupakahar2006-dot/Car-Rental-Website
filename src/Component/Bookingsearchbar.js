import { useState } from 'react';
import search from '../assets/search_yellow.svg'
import clock from '../assets/clock.svg'
import calendar from '../assets/calendar.svg'
import aroow from '../assets/right-arrow-circle.svg'

export function Bookingsearchbar() {
    const [activeTab, setActiveTab] = useState('driver');

    return (
        <>
            <section className="booking-wrapper">
                <div className="booking-card">
                    {/* Top Row: Category Pills & Info Link */}
                    <div className="booking-top-row">
                        <div className="booking-tabs">
                            <button
                                type="button"
                                className={`booking-tab ${activeTab === 'driver' ? 'active' : ''}`}
                                onClick={() => setActiveTab('driver')}
                            >
                                Car Rental with Driver
                            </button>
                            <button
                                type="button"
                                className={`booking-tab ${activeTab === 'self' ? 'active' : ''}`}
                                onClick={() => setActiveTab('self')}
                            >
                                Self-Drive Car Rental
                            </button>
                            <button
                                type="button"
                                className={`booking-tab ${activeTab === 'wedding' ? 'active' : ''}`}
                                onClick={() => setActiveTab('wedding')}
                            >
                                Wedding Car Rental
                            </button>
                        </div>

                        <a href="#reservation-info" className="booking-info-link">
                            More info about car reservation
                        </a>
                    </div>

                    {/* Bottom Row: Search Inputs & Yellow Button */}
                    <form className="booking-form">
                        <div className="booking-field location-field">
                            <label className="field-label">
                                Pick-up Location <span><img src={aroow} className="arrow_icon" alt="aroow_icon" /></span>
                            </label>
                            <div className="field-input-box">
                                <select defaultValue="imam" className="location-select">
                                    <option value="imam">Tehran - Imam Khomeini Airport</option>
                                    <option value="mehrabad">Tehran - Mehrabad Airport</option>
                                    <option value="shadman">Tehran - Shadman St.</option>
                                </select>
                            </div>
                        </div>

                        <div className="booking-field">
                            <label className="field-label">
                                Pick-up Date <span><img src={aroow} className="arrow_icon" alt="aroow_icon" /></span>
                            </label>
                            <div className="field-input-box">
                                <span><img src={calendar} className="field-icon" alt="calendar_icon" /></span>
                                <input type="text" defaultValue="2024/04/29" />
                            </div>
                        </div>

                        <div className="booking-field">
                            <label className="field-label">
                                Pick-up Time <span><img src={aroow} className="arrow_icon" alt="aroow_icon" /></span>
                            </label>
                            <div className="field-input-box">
                                <span><img src={clock} className="field-icon" alt='clock_icon' /></span>
                                <input type="text" defaultValue="07:00" />
                            </div>
                        </div>

                        <div className="booking-field">
                            <label className="field-label">
                                Return Date <span><img src={aroow} className="arrow_icon" alt='arrow_icon' /></span>
                            </label>
                            <div className="field-input-box">
                                <span><img src={calendar} className="field-icon" alt='calendar_icon' /></span>
                                <input type="text" defaultValue="2024/04/29" />
                            </div>
                        </div>

                        <div className="booking-field">
                            <label className="field-label">
                                Return Time <span><img src={aroow} className="arrow_icon" alt='arrow_icon' /></span>
                            </label>
                            <div className="field-input-box">
                                <span><img src={clock} className="field-icon" alt='clock_icon' /></span>
                                <input type="text" defaultValue="07:00" />
                            </div>
                        </div>

                        <button type="submit" className="booking-search-btn">
                            <img src={search} alt='search_icon' />
                        </button>

                    </form>
                </div>
            </section>
        </>
    )
}