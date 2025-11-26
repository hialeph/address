// DOM 요소 가져오기
let searchBtn, addressSearch, detailAddressInput, resetBtn;
let postcodeEl, roadAddressEl, jibunAddressEl, buildingNameEl;
let sidoEl, sigunguEl, bnameEl, jibunEl, fullAddressEl;
let addressLayer, addressWrap, closeLayerBtn;

// 선택한 주소 데이터 저장
let selectedAddressData = null;

// DOM 요소 초기화
function initDOMElements() {
    searchBtn = document.getElementById('search-btn');
    addressSearch = document.getElementById('address-search');
    detailAddressInput = document.getElementById('detail-address');
    resetBtn = document.getElementById('reset-btn');
    
    postcodeEl = document.getElementById('postcode');
    roadAddressEl = document.getElementById('road-address');
    jibunAddressEl = document.getElementById('jibun-address');
    buildingNameEl = document.getElementById('building-name');
    sidoEl = document.getElementById('sido');
    sigunguEl = document.getElementById('sigungu');
    bnameEl = document.getElementById('bname');
    jibunEl = document.getElementById('jibun');
    fullAddressEl = document.getElementById('full-address');
    
    addressLayer = document.getElementById('address-layer');
    addressWrap = document.getElementById('address-wrap');
    closeLayerBtn = document.getElementById('close-layer');
}

// 카카오 API 로드 확인
function checkDaumAPI() {
    if (typeof daum === 'undefined' || typeof daum.Postcode === 'undefined') {
        console.error('카카오 주소 검색 API가 로드되지 않았습니다.');
        alert('주소 검색 API를 불러오는 중입니다. 잠시 후 다시 시도해주세요.');
        return false;
    }
    return true;
}

// 이벤트 리스너 초기화
function initEventListeners() {
    // 주소 검색 버튼 클릭 이벤트
    searchBtn.addEventListener('click', () => {
        if (checkDaumAPI()) {
            openAddressSearch();
        }
    });

    // 주소 검색 입력란 클릭 이벤트
    addressSearch.addEventListener('click', () => {
        if (checkDaumAPI()) {
            openAddressSearch();
        }
    });

    // 상세 주소 입력 시 전체 주소 업데이트
    detailAddressInput.addEventListener('input', () => {
        updateFullAddress();
    });

    // 초기화 버튼 클릭 이벤트
    resetBtn.addEventListener('click', () => {
        resetForm();
    });
    
    // 레이어 닫기 버튼
    closeLayerBtn.addEventListener('click', () => {
        closeAddressLayer();
    });

    // 레이어 배경 클릭 시 닫기
    addressLayer.addEventListener('click', (e) => {
        if (e.target === addressLayer) {
            closeAddressLayer();
        }
    });
}


// 주소 검색 팝업 열기
function openAddressSearch() {
    try {
        console.log('주소 검색 레이어 열기 시도...');
        
        // 레이어 표시
        addressLayer.style.display = 'block';
        
        // body 스크롤 방지 (레이어 열릴 때)
        document.body.style.overflow = 'hidden';
        document.body.style.position = 'fixed';
        document.body.style.width = '100%';
        
        // 기존 내용 제거
        addressWrap.innerHTML = '';
        
        // 레이어 컨테이너 찾기
        const layerContainer = addressWrap.parentElement;
        
        // 카카오 주소 검색 API 초기화
        const postcode = new daum.Postcode({
            oncomplete: function(data) {
                console.log('주소 선택 완료:', data);
                
                // 선택한 주소 데이터 저장
                selectedAddressData = data;
                
                // 레이어 닫기
                closeAddressLayer();
                
                // 주소 정보 표시
                displayAddressInfo(data);
                
                // 상세 주소 입력란 포커스
                setTimeout(() => {
                    detailAddressInput.focus();
                }, 100);
            },
            onclose: function(state) {
                // 사용자가 검색 창을 닫을 때
                console.log('검색 창 닫힘 상태:', state);
                if (state === 'FORCE_CLOSE') {
                    // 강제로 닫힌 경우
                    console.log('검색 창이 강제로 닫혔습니다.');
                    closeAddressLayer();
                } else if (state === 'COMPLETE_CLOSE') {
                    // 정상적으로 주소를 선택한 경우 (oncomplete에서 이미 처리됨)
                    console.log('주소 선택이 완료되었습니다.');
                }
            },
            width: '100%',
            height: '100%'
        });
        
        // embed 실행
        postcode.embed(addressWrap);
        
        // embed 후 iframe이 제대로 로드되었는지 확인
        setTimeout(() => {
            const iframe = addressWrap.querySelector('iframe');
            if (iframe) {
                console.log('카카오 주소 검색 iframe 로드 완료');
                // iframe이 제대로 표시되도록 확인
                iframe.style.width = '100%';
                iframe.style.height = '100%';
            } else {
                console.warn('카카오 주소 검색 iframe을 찾을 수 없습니다.');
            }
        }, 300);
        
        // 입력창 포커스 시 스크롤 조정
        setTimeout(() => {
            const inputElements = addressWrap.querySelectorAll('input');
            inputElements.forEach(input => {
                input.addEventListener('focus', function() {
                    // 입력창이 보이도록 스크롤 조정
                    setTimeout(() => {
                        this.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }, 300);
                });
            });
        }, 500);
        
        console.log('주소 검색 레이어 열기 완료');
        
    } catch (error) {
        console.error('주소 검색 레이어 열기 오류:', error);
        alert('주소 검색을 열 수 없습니다: ' + error.message);
        closeAddressLayer();
    }
}

// 레이어 닫기 함수
function closeAddressLayer() {
    addressLayer.style.display = 'none';
    addressWrap.innerHTML = '';
    
    // body 스크롤 복원
    document.body.style.overflow = '';
    document.body.style.position = '';
    document.body.style.width = '';
}

// 주소 정보 표시
function displayAddressInfo(data) {
    console.log('주소 정보 표시:', data);
    
    // 기본 주소 정보
    postcodeEl.textContent = data.zonecode || '-';
    roadAddressEl.textContent = data.roadAddress || '-';
    jibunAddressEl.textContent = data.jibunAddress || '-';
    
    // 건물명
    buildingNameEl.textContent = data.buildingName || '-';
    
    // 시/도
    sidoEl.textContent = data.sido || '-';
    
    // 시/군/구
    sigunguEl.textContent = data.sigungu || '-';
    
    // 법정동/리
    bnameEl.textContent = data.bname || '-';
    
    // 지번
    jibunEl.textContent = data.jibun || '-';
    
    // 검색 입력란에 도로명 주소 표시
    addressSearch.value = data.roadAddress || data.jibunAddress || '';
    
    // 전체 주소 업데이트
    updateFullAddress();
    
    console.log('주소 정보 표시 완료');
}

// 전체 주소 업데이트
function updateFullAddress() {
    if (!selectedAddressData) return;
    
    const detailAddress = detailAddressInput.value.trim();
    const roadAddress = selectedAddressData.roadAddress || selectedAddressData.jibunAddress || '';
    
    let fullAddress = roadAddress;
    
    if (detailAddress) {
        fullAddress += ' ' + detailAddress;
    }
    
    fullAddressEl.textContent = fullAddress || '-';
}

// 폼 초기화
function resetForm() {
    selectedAddressData = null;
    addressSearch.value = '';
    detailAddressInput.value = '';
    
    postcodeEl.textContent = '-';
    roadAddressEl.textContent = '-';
    jibunAddressEl.textContent = '-';
    buildingNameEl.textContent = '-';
    sidoEl.textContent = '-';
    sigunguEl.textContent = '-';
    bnameEl.textContent = '-';
    jibunEl.textContent = '-';
    fullAddressEl.textContent = '-';
    
    addressSearch.focus();
}

// 애플리케이션 초기화
function initApp() {
    initDOMElements();
    initEventListeners();
    
    // 주소 검색 입력란에 포커스
    addressSearch.focus();
}

// 페이지 로드 완료 시 초기화
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

