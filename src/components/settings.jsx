import React, { useRef, useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPalette, faSun, faMoon } from '@fortawesome/free-solid-svg-icons'; 

const Settings = () => {
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [themeMode, setThemeMode] = useState('light');

    const popupRef = useRef(null);
    const buttonRef = useRef(null);

    const togglePopup = () => setIsPopupOpen(!isPopupOpen);

    const setTheme = (mode) => {
        setThemeMode(mode);
        // Toggles the 'dark' class on the root HTML element
        if (mode === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        setIsPopupOpen(false); // Close the popup after selection
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                popupRef.current && 
                !popupRef.current.contains(event.target) &&
                buttonRef.current &&
                !buttonRef.current.contains(event.target)
            ) {
                setIsPopupOpen(false);
            }
        };
        // Add event listener when component mounts
        document.addEventListener('mousedown', handleClickOutside);
        
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []); 

    return (
        <div className="relative">
             {/* Settings Button */}
          <button
            ref={buttonRef}
            onClick={togglePopup}
            className="p-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full shadow-md hover:bg-gray-300 dark:hover:bg-gray-600 transition duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Toggle Theme Settings">
            <FontAwesomeIcon icon={faPalette} className={`w-5 h-5 transition-transform ${isPopupOpen ? 'rotate-90' : ''}`} />
          </button>

          {/* Popup Menu */}
          {isPopupOpen && (
            <div
              ref={popupRef}
              className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl py-2 z-10 border border-gray-200 dark:border-gray-700"
            >
              <button
                onClick={() => setTheme('light')}
                className={`flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 ${
                  themeMode === 'light' ? 'bg-blue-100 dark:bg-blue-900 font-semibold' : ''}`}>
                <FontAwesomeIcon icon={faSun} className="mr-3 w-4 h-4" />
                Light Mode
              </button>
              <button
                onClick={() => setTheme('dark')}
                className={`flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 ${
                  themeMode === 'dark' ? 'bg-blue-100 dark:bg-blue-900 font-semibold' : ''
                }`}>
                <FontAwesomeIcon icon={faMoon} className="mr-3 w-4 h-4" />
                Dark Mode
              </button>
            </div>
          )}
        </div>
      );
}

export default Settings;