import React from 'react';

function LocationButton({ onMoveToMyLocation }) {
    return (
        <button
            onClick={onMoveToMyLocation}
            style={{
                position: 'absolute',
                bottom: '30px',
                right: '20px',
                zIndex: 100,
                width: '50px',
                height: '50px',
                backgroundColor: 'white',
                border: 'none',
                borderRadius: '50%',
                boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'transform 0.2s ease-in-out'
            }}
            onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.9)'}
            onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
            title="내 위치로 이동"
        >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00c73c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <circle cx="12" cy="12" r="3"></circle>
                <line x1="12" y1="1" x2="12" y2="4"></line>
                <line x1="12" y1="20" x2="12" y2="23"></line>
                <line x1="1" y1="12" x2="4" y2="12"></line>
                <line x1="20" y1="12" x2="23" y2="12"></line>
            </svg>
        </button>
    );
}

export default LocationButton;