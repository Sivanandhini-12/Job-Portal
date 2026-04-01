let selectedJob = '';

function hideAllModals() {
  document.getElementById('welcomeModal').classList.add('hidden');
  document.getElementById('loginModal').classList.add('hidden');
  document.getElementById('registerModal').classList.add('hidden');
  document.getElementById('applyModal').classList.add('hidden');
}

function openModal(id) {
  hideAllModals();
  document.getElementById(id).classList.remove('hidden');
}

function registerUser() {
  const existingUser = localStorage.getItem('jobUser');
  if (existingUser) {
    alert('Account already registered. Please login.');
    openModal('loginModal');
    return;
  }

  const user = {
    name: document.getElementById('regName').value,
    email: document.getElementById('regEmail').value,
    password: document.getElementById('regPassword').value
  };

  localStorage.setItem('jobUser', JSON.stringify(user));
  showWebsite();
}

function loginUser() {
  const user = JSON.parse(localStorage.getItem('jobUser'));
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  if (user && user.email === email && user.password === password) {
    showWebsite();
  } else {
    alert('Invalid login');
  }
}

function showWebsite() {
  hideAllModals();
  document.getElementById('websiteContent').style.display = 'block';

  const user = JSON.parse(localStorage.getItem('jobUser'));
  if (user) {
    document.getElementById('profileName').textContent = '👤 ' + user.name;
  }
}

function searchJobs() {
  const value = document.getElementById('searchInput').value.toLowerCase();
  document.querySelectorAll('.job-card').forEach(card => {
    card.style.display = card.dataset.title.includes(value) ? 'block' : 'block';
    if (value) {
      card.style.display = card.dataset.title.includes(value) ? 'block' : 'none';
    }
  });
}

function openApplyForm(job) {
  selectedJob = job;
  const user = JSON.parse(localStorage.getItem('jobUser'));

  if (!user) {
    openModal('loginModal');
    return;
  }

  const appliedJobs = JSON.parse(localStorage.getItem('appliedJobs') || '[]');
  if (appliedJobs.includes(job)) {
    alert('You have already applied for ' + job);
    return;
  }

  document.getElementById('appName').value = user.name;
  document.getElementById('appEmail').value = user.email;
  openModal('applyModal');
}

function submitApplication() {
  const phone = document.getElementById('appPhone').value;
  const skills = document.getElementById('appSkills').value;
  const resume = document.getElementById('appResume').files[0];

  if (!phone || !skills || !resume) {
    alert('Fill all details and upload resume');
    return;
  }

  const appliedJobs = JSON.parse(localStorage.getItem('appliedJobs') || '[]');
  appliedJobs.push(selectedJob);
  localStorage.setItem('appliedJobs', JSON.stringify(appliedJobs));

  alert('Applied successfully for ' + selectedJob);
  showWebsite();
}

function logoutUser() {
  hideAllModals();
  document.getElementById('websiteContent').style.display = 'none';
  openModal('welcomeModal');
}

window.onload = function () {
  // Always ask login/register first when website opens
  document.getElementById('websiteContent').style.display = 'none';
  hideAllModals();
  openModal('welcomeModal');
};
