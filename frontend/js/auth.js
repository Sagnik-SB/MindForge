const authForm = document.getElementById('auth-form');
const authTitle = document.getElementById('auth-title');
const toggleAuth = document.getElementById('toggle-auth');
const usernameGroup = document.getElementById('username-group');
const toggleText = document.getElementById('toggle-text');
const errorMsg = document.getElementById('error-msg');
const successMsg = document.getElementById('success-msg');

let isLogin = true;

toggleAuth.addEventListener('click', (e) => {
    e.preventDefault();
    isLogin = !isLogin;
    updateUI();
});

function updateUI() {
    if (isLogin) {
        authTitle.innerText = "Login";
        usernameGroup.style.display = 'none';
        toggleText.innerText = "New here?";
        toggleAuth.innerText = "Register";
    } else {
        authTitle.innerText = "Register";
        usernameGroup.style.display = 'block';
        toggleText.innerText = "Already have an account?";
        toggleAuth.innerText = "Login";
    }
    errorMsg.innerText = '';
    successMsg.innerText = '';
}

authForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorMsg.innerText = '';
    successMsg.innerText = '';

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const username = document.getElementById('username').value;

    const endpoint = isLogin ? '/auth/login' : '/auth/register';
    const body = isLogin ? { email, password } : { username, email, password };

    try {
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Something went wrong');
        }

        if (isLogin) {
            localStorage.setItem('token', data.accessToken);
            localStorage.setItem('user', JSON.stringify({ id: data.id, username: data.username, email: data.email }));
            window.location.href = 'dashboard.html';
        } else {
            successMsg.innerText = "Registration successful! Please login.";
            isLogin = true;
            updateUI();
        }
    } catch (err) {
        console.error(err);
        if (err.message.includes('Failed to fetch') || err.message.includes('NetworkError')) {
            errorMsg.innerText = "Cannot connect to server. Ensure backend is running.";
        } else {
            errorMsg.innerText = err.message;
        }
    }
});
