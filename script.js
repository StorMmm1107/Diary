// 로그인 확인
const currentUser = sessionStorage.getItem('currentUser');
const displayName = sessionStorage.getItem('displayName');

if (!currentUser) {
    // 로그인 안 되어 있으면 로그인 페이지로
    alert('로그인이 필요합니다.');
    window.location.href = 'login.html';
}

// 현재 사용자 이름 표시
document.getElementById('currentUserName').textContent = `${displayName}님으로 로그인 중`;

// 로그아웃 버튼
document.getElementById('logoutBtn').addEventListener('click', function() {
    sessionStorage.clear();
    alert('로그아웃되었습니다.');
    window.location.href = 'login.html';
});

// 오늘 날짜를 기본값으로 설정
const today = new Date().toISOString().split('T')[0];
document.getElementById('date').value = today;

// 일기 데이터를 저장할 배열 (실제로는 서버에 저장해야 함)
let diaries = JSON.parse(localStorage.getItem('diaries')) || [];

// 폼 제출 처리
document.getElementById('diaryForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const date = document.getElementById('date').value;
    const title = document.getElementById('title').value;
    const content = document.getElementById('content').value;

    // 일기 객체 생성 (로그인한 사용자가 자동으로 작성자가 됨)
    const diary = {
        id: Date.now(),
        author: currentUser,
        authorName: displayName,
        date: date,
        title: title,
        content: content
    };

    // 배열에 추가
    diaries.unshift(diary);
    
    // localStorage에 저장
    localStorage.setItem('diaries', JSON.stringify(diaries));

    // 화면 갱신
    displayDiaries();

    // 폼 초기화
    document.getElementById('title').value = '';
    document.getElementById('content').value = '';
    document.getElementById('date').value = today;

    alert('일기가 저장되었습니다! 📝\n상대방만 읽을 수 있어요.');
});

// 일기 목록 표시 함수 (상대방이 쓴 일기만 보임)
function displayDiaries() {
    const container = document.getElementById('diaryEntries');
    
    // 상대방이 쓴 일기만 필터링
    const otherDiaries = diaries.filter(diary => diary.author !== currentUser);

    if (otherDiaries.length === 0) {
        container.innerHTML = '<div class="empty-state">아직 상대방이 작성한 일기가 없습니다.</div>';
        return;
    }

    container.innerHTML = otherDiaries.map(diary => `
        <div class="diary-item">
            <div class="diary-header">
                <span class="diary-title">${diary.title}</span>
                <span class="diary-meta">${diary.authorName} · ${diary.date}</span>
            </div>
            <div class="diary-content">${diary.content}</div>
        </div>
    `).join('');
}

// 페이지 로드 시 일기 목록 표시
displayDiaries();