// 사용자 정보 (실제로는 백엔드에서 관리해야 함)
const users = {
    'user1': {
        password: '1234',
        displayName: '나'
    },
    'user2': {
        password: '5678',
        displayName: '채은'
    }
};

// 로그인 폼 처리
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // 로그인 검증
    if (users[username] && users[username].password === password) {
        // 로그인 성공 - 세션 저장
        sessionStorage.setItem('currentUser', username);
        sessionStorage.setItem('displayName', users[username].displayName);
        
        alert(`${users[username].displayName}님 환영합니다! 🎉`);
         
        // 메인 페이지로 이동
        window.location.href = 'index.html';
    } else {
        alert('사용자 또는 비밀번호가 올바르지 않습니다.');
    }
});