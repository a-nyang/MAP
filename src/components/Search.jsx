import React, { useState } from 'react';

function Search({ onSearch, onResultClick, onClear, onSetRoute }) {
    const [keyword, setKeyword] = useState("");
    const [results, setResults] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const handleClear = () => {
        setKeyword("");
        setResults([]);
        if (onClear) {
            onClear();
        }
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        if (!keyword.trim()) {
            handleClear()
        }

        setIsLoading(true);
        try {
            const response = await fetch(`/v1/search/local.json?query=${encodeURIComponent(keyword)}&display=10`, {
                headers: {
                    'X-Naver-Client-Id': 'TEST',
                    'X-Naver-Client-Secret': 'TEST',
                }
            });
            const data = await response.json();
            const items = data.items || [];

            setResults(items);
            if (onSearch) onSearch(items);
        } catch (e) {
            console.error("검색 실패:", e);
        } finally {
            setIsLoading(false);
        }
    };

    const routeBtnStyle = {
        padding: '6px 10px',
        fontSize: '11px',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontWeight: 'bold',
        transition: 'transform 0.1s, opacity 0.2s',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    };

    return (
        <div style={{
            width: '350px',
            maxHeight: '80vh',
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: 'white',
            borderRadius: '12px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
            overflow: 'hidden'
        }}>
            {/* 검색창 영역 */}
            <div style={{ padding: '12px' }}>
                <form
                    onSubmit={handleFormSubmit}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        backgroundColor: '#f5f6f7',
                        padding: '6px 10px',
                        borderRadius: '8px',
                    }}
                >
                    <input
                        type="text"
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        placeholder="장소 검색"
                        style={{
                            border: 'none', outline: 'none', flex: 1,
                            fontSize: '15px', background: 'transparent'
                        }}
                    />
                    {keyword && (
                        <button type="button" onClick={handleClear} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ccc', padding: '0 8px' }}>✕</button>
                    )}
                    <button type="submit" style={{ background: '#00c73c', color: 'white', border: 'none', borderRadius: '6px', padding: '6px 12px', cursor: 'pointer', fontWeight: 'bold' }}>
                        {isLoading ? "검색중" : "검색"}
                    </button>
                </form>
            </div>

            {/* 결과 리스트 영역: 결과가 있을 때만 경계선과 리스트가 나타남 */}
            {results.length > 0 && (
                <div style={{
                    flex: 1,
                    overflowY: 'auto',
                    borderTop: '1px solid #eee',
                    backgroundColor: 'white'
                }}>
                    {results.map((item, index) => (
                        <div key={index} style={{
                            padding: '15px',
                            borderBottom: '1px solid #f9f9f9',
                            position: 'relative',
                            cursor: 'pointer'
                        }} onClick={() => onResultClick(item, index)}>
                            <div style={{ paddingRight: '100px' }}>
                                <div style={{ fontWeight: 'bold', fontSize: '14px' }} dangerouslySetInnerHTML={{ __html: item.title }} />
                                <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>{item.address}</div>
                            </div>

                            <div style={{
                                position: 'absolute', right: '10px', top: '50%',
                                transform: 'translateY(-50%)', display: 'flex', gap: '6px'
                            }}>
                                <button
                                    onClick={(e) => { e.stopPropagation(); onSetRoute('origin', item); }}
                                    style={{ ...routeBtnStyle, backgroundColor: '#206def' }}
                                    className="route-btn"
                                >출발</button>
                                <button
                                    onClick={(e) => { e.stopPropagation(); onSetRoute('destination', item); }}
                                    style={{ ...routeBtnStyle, backgroundColor: '#ff5a5f' }}
                                    className="route-btn"
                                >도착</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Search;