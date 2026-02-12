import React from 'react';

function Direction({ origin, destination, onClear }) {
    if (!origin && !destination) return null;

    return (
        <div style={{
            width: '350px', marginTop: '10px', backgroundColor: 'white',
            borderRadius: '12px', boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
            padding: '15px', boxSizing: 'border-box',
            animation: 'slideDown 0.3s ease-out' // 등장 애니메이션
        }}>
            <style>
                {`
                    @keyframes slideDown {
                        from { opacity: 0; transform: translateY(-10px); }
                        to { opacity: 1; transform: translateY(0); }
                    }
                    @keyframes highlight {
                        0% { background-color: #f5f6f7; }
                        50% { background-color: #e8f5e9; }
                        100% { background-color: #f5f6f7; }
                    }
                    .input-updated { animation: highlight 0.5s ease; }
                `}
            </style>

            <div style={{ display: 'flex', flexDirection: 'column', position: 'relative', gap: '12px' }}>
                {/* 출발지와 도착지를 잇는 수직 라인 디자인 */}
                <div style={{
                    position: 'absolute',
                    left: '14px', // '출발/도착' 글자 중앙 위치에 맞춰 조절
                    top: '22px',
                    bottom: '22px',
                    width: '1px',
                    borderLeft: '2px dashed #e0e0e0', // 점선 효과
                    zIndex: 1
                }}></div>

                {/* 출발 섹션 */}
                <div style={{ display: 'flex', alignItems: 'center', zIndex: 2 }}>
                    <div style={{
                        color: '#206def',
                        fontWeight: '800', // 아주 두껍게
                        fontSize: '13px',
                        marginRight: '15px',
                        width: '32px',
                        height: '32px',
                        backgroundColor: '#eef4ff', // 연한 배경 추가로 버튼 느낌
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>출발</div>
                    <div className={origin ? 'input-updated' : ''} style={{
                        ...inputStyle,
                        fontWeight: origin ? '700' : '400', // 선택되면 더 두껍게
                        fontSize: '14px',
                        color: origin ? '#1a1a1a' : '#999',
                        border: origin ? '1px solid #206def' : '1px solid transparent',
                        boxShadow: origin ? '0 0 0 3px rgba(32, 109, 239, 0.1)' : 'none',
                        transition: 'all 0.3s ease'
                    }}>
                        {origin ? origin.title.replace(/<[^>]*>?/gm, '') : '출발지를 선택하세요'}
                    </div>
                </div>

                {/* 도착 섹션 */}
                <div style={{ display: 'flex', alignItems: 'center', zIndex: 2 }}>
                    <div style={{
                        color: '#ff5a5f',
                        fontWeight: '800',
                        fontSize: '13px',
                        marginRight: '15px',
                        width: '32px',
                        height: '32px',
                        backgroundColor: '#fff0f0',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>도착</div>
                    <div className={destination ? 'input-updated' : ''} style={{
                        ...inputStyle,
                        fontWeight: destination ? '700' : '400',
                        fontSize: '14px',
                        color: destination ? '#1a1a1a' : '#999',
                        border: destination ? '1px solid #ff5a5f' : '1px solid transparent',
                        boxShadow: destination ? '0 0 0 3px rgba(255, 90, 95, 0.1)' : 'none',
                        transition: 'all 0.3s ease'
                    }}>
                        {destination ? destination.title.replace(/<[^>]*>?/gm, '') : '도착지를 선택하세요'}
                    </div>
                </div>
            </div>
            <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                <button onClick={onClear} style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#888' }}>취소</button>
                <button style={{ backgroundColor: '#00c73c', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>길찾기</button>
            </div>
        </div>
    );
}

const inputStyle = { flex: 1, padding: '8px', backgroundColor: '#f5f6f7', borderRadius: '6px', fontSize: '13px', color: '#333', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' };

export default Direction;