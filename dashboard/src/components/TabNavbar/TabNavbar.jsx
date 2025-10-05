import React from 'react'
import './tabnavbar.css'


const tabs = [
    { label: 'Home', path: '/' },

    { label: 'Date & Time', path: '/tab2' },
    { label: 'Text Editor', path: '/tab3' },
    { label: 'Image Picker', path: '/tab4' }, // Changed path to be unique
    { label: 'Document Picker', path: '/tab5' }, // Changed path to be unique
    { label: 'Cards', path: '/tab6' }, // Changed path to be unique
    { label: 'Tab 7', path: '/tab7' }, // Changed path to be unique
    { label: 'Tab 8', path: '/tab8' }, // Changed path to be unique
    { label: 'Tab 9', path: '/tab9' }, // Changed path to be unique

];

const TabNavbar = () => {
    return (
        <div className='tabnavbar'>
            <div className='tabnavbar-links'> {

                tabs.map((tab) => (
                    <a key={tab.path} href={tab.path}>{tab.label}</a>
                ))
            }</div>
        </div>
    )
}

export default TabNavbar
