import React, { useEffect, useRef, useState } from 'react';
import Search from "./components/Search.jsx"
import LocationButton from "./components/LocationButton.jsx";
import Direction from "./components/Direction.jsx";

function App() {
    const mapElement = useRef(null);
    const mapRef = useRef(null);
    const markersRef = useRef([]); // 마커들을 관리하기 위한 ref
    const infoWindowRef = useRef(null); // 정보창 관리
    const [route, setRoute] = React.useState({ origin: null, destination: null });

    useEffect(() => {
        const { naver } = window;
        if (!mapElement.current || !naver) return;

        const mapOptions = {
            center: new naver.maps.LatLng(37.3595704, 127.105399),
            zoom: 15,
            zoomControl: false,
            mapTypeControl: true,
        };
        const map = new naver.maps.Map(mapElement.current, mapOptions);
        mapRef.current = map;

        infoWindowRef.current = new naver.maps.InfoWindow({
            content: '',
            borderWidth: 0,
            disableAnchor: true,
            backgroundColor: 'transparent',
        });

        naver.maps.Event.addListener(map, 'click', () => {
            if (infoWindowRef.current.getMap()) {
                infoWindowRef.current.close();
            }
        });

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((position) => {
                const { latitude, longitude } = position.coords;
                const currentLatLng = new naver.maps.LatLng(latitude, longitude);
                map.setCenter(currentLatLng);

                new naver.maps.Marker({
                    position: currentLatLng,
                    map: map,
                    icon: {
                        content: '<div style="width:15px;height:15px;background:red;border-radius:50%;border:2px solid white;"></div>',
                        anchor: new naver.maps.Point(7, 7),
                    }
                });
            });
        }

        const handleResize = () => map.setSize(new naver.maps.Size(window.innerWidth, window.innerHeight));
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const displayMarkers = (items) => {
        const { naver } = window;
        const map = mapRef.current;

        markersRef.current.forEach(marker => marker.setMap(null));
        markersRef.current = [];

        if (!items || items.length === 0) return;

        const bounds = new naver.maps.LatLngBounds();

        items.forEach((item) => {
            // 네이버 지역 검색 API는 좌표를 KATECH(TM128)로 주므로 변환이 필요할 수 있습니다.
            // 하지만 최신 API는 정수형 좌표를 주는데, 보통 1e7로 나누어 변환하거나
            // 주소 검색 API(Geocoding)를 혼합해 사용합니다.
            // 아래는 API 응답의 mapx, mapy를 숫자로 변환하는 예시입니다.
            const lng = item.mapx / 10000000;
            const lat = item.mapy / 10000000;
            const position = new naver.maps.LatLng(lat, lng);

            const marker = new naver.maps.Marker({
                position,
                map,
                animation: naver.maps.Animation.DROP
            });

            naver.maps.Event.addListener(marker, 'click', () => {
                const title = item.title.replace(/<[^>]*>?/gm, '');
                const address = item.address.replace(/<[^>]*>?/gm, '');

                window.currentInfoItem = item;

                const contentString = `
                    <div style="padding:10px; background:white; border-radius:8px; border:1px solid #ccc; box-shadow: 0 2px 6px rgba(0,0,0,0.3);">
                        <h4 style="margin:0 0 5px 0;">${title}</h4>
                        <p style="margin:0; font-size:12px;">${address}</p>
                        <div style="display:flex; gap:5px; margin-top:10px">
                            <button onclick="setRouteFromInfo('origin')" style="flex:1; padding:5px; font-size:12px; cursor:pointer; background:#206def; color:white; border:none; border-radius:4px;">출발</button>
                            <button onclick="setRouteFromInfo('destination')" style="flex:1; padding:5px; font-size:12px; cursor:pointer; background:#ff5a5f; color:white; border:none; border-radius:4px;">도착</button>
                        </div>
                    </div>
                `;
                infoWindowRef.current.setContent(contentString);
                infoWindowRef.current.open(map, marker);
            });

            markersRef.current.push(marker);
            bounds.extend(position);
        });

        // 모든 마커가 보이도록 지도 범위 조절
        map.panToBounds(bounds);
    };



    const handleSearchResult = (items) => {
        displayMarkers(items); // 지도에 마커 찍는 로직 호출
    };

    const handleItemClick = (item, index) => {
        const { naver } = window;
        const pos = new naver.maps.LatLng(item.mapy / 10000000, item.mapx / 10000000);

        mapRef.current.panTo(pos);
        if (markersRef.current[index]) {
            openInfo(item, markersRef.current[index]);
        }
    };

    const handleClearMap = () => {
        markersRef.current.forEach(marker => marker.setMap(null));
        markersRef.current = [];

        if (infoWindowRef.current) {
            infoWindowRef.current.close();
        }
    };

    const moveToMyLocation = () => {
        const { naver } = window;
        if (!mapRef.current || !naver) return;

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    const currentLatLng = new naver.maps.LatLng(latitude, longitude);
                    mapRef.current.panTo(currentLatLng);
                },
                (err) => {
                    alert("위치 정보 권한을 허용해주세요.");
                }
            );
        } else {
            alert("이 브라우저에서는 위치 서비스를 지원하지 않습니다.");
        }
    };

    const handleSetRoute = (type, item) => {
        setRoute(prev => {
            const otherType = type === 'origin' ? 'destination' : 'origin';
            const otherItem = prev[otherType];

            if (otherItem && otherItem.title === item.title && otherItem.address === item.address) {
                alert("출발지와 도착지를 동일하게 설정할 수 없습니다.");
                return prev;
            }
            return { ...prev, [type]: item };
        });
        if (infoWindowRef.current) infoWindowRef.current.close();
    };

    useEffect(() => {
        window.setRouteFromInfo = (type) => {
            if (window.currentInfoItem) {
                handleSetRoute(type, window.currentInfoItem);
            }
        };
    }, [handleSetRoute]); // handleSetRoute가 정의될 때마다 갱신


    const openInfo = (item, marker) => {
        const title = item.title.replace(/<[^>]*>?/gm, '');
        const address = item.address.replace(/<[^>]*>?/gm, '');

        window.currentInfoItem = item;

        const content = `
        <div style="padding:15px; background:white; border-radius:12px; border:1px solid #eee; box-shadow: 0 4px 12px rgba(0,0,0,0.15); min-width:200px;">
            <h4 style="margin:0 0 5px 0; font-size:15px; color:#1a1a1a;">${title}</h4>
            <p style="margin:0; font-size:12px; color:#666;">${address}</p>
            <div style="display:flex; gap:8px; margin-top:12px">
                <button onclick="window.setRouteFromInfo('origin')" style="flex:1; padding:8px; font-size:12px; cursor:pointer; background:#206def; color:white; border:none; border-radius:6px; font-weight:bold;">출발</button>
                <button onclick="window.setRouteFromInfo('destination')" style="flex:1; padding:8px; font-size:12px; cursor:pointer; background:#ff5a5f; color:white; border:none; border-radius:6px; font-weight:bold;">도착</button>
            </div>
        </div>
    `;
        infoWindowRef.current.setContent(content);
        infoWindowRef.current.open(mapRef.current, marker);
    };

    return (
        <div style={{ width: '100%', height: '100vh', position: 'relative' }}>
            <div ref={mapElement} style={{ width: '100%', height: '100%', position: 'absolute' }} />

            {/* 플로팅 메뉴 레이어 */}
            <div style={{ position: 'absolute', top: '20px', left: '20px', zIndex: 100 }}>
                <Search
                    onSearch={handleSearchResult}
                    onResultClick={handleItemClick}
                    onClear={handleClearMap}
                    onSetRoute={handleSetRoute}
                />
                {/* 길찾기 UI: 출발이나 도착이 하나라도 있으면 표시 */}
                <Direction
                    origin={route.origin}
                    destination={route.destination}
                    onClear={() => setRoute({ origin: null, destination: null })}
                />
            </div>

            <LocationButton onMoveToMyLocation={moveToMyLocation} />
        </div>
    );
}

export default App;