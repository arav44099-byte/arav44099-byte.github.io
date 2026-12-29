let profile;
const el = (id) => document.getElementById(id);
const lines = (arr) => Array.isArray(arr) && arr.length ? arr : [];
function readProfile() { try { return JSON.parse(localStorage.getItem('lw2-profile')) || window.DEFAULT_PROFILE; } catch { return window.DEFAULT_PROFILE; } }
function loadProfile() {
  profile = readProfile();
  el('name').textContent = profile.name; el('footer-name').textContent = profile.name;
  el('headline').textContent = profile.headline; el('summary').textContent = profile.summary;
  const courses = el('courses');
  courses.replaceChildren(...lines(profile.courses).map((course, i) => { const card = document.createElement('article'); card.className = 'course-card'; card.innerHTML = `<span>0${i + 1}</span><h3></h3>`; card.querySelector('h3').textContent = course; return card; }));
  el('university-link').href = profile.universityUrl || '#';
  if (profile.chatbotUrl) { const link = document.createElement('a'); link.className = 'primary'; link.target = '_blank'; link.rel = 'noreferrer'; link.href = profile.chatbotUrl; link.textContent = 'Open hosted chatbot'; el('hosted-link').replaceChildren(link); }
}
function answer(question) {
  const q = question.toLowerCase();
  if (/course|study|studying|university|vilnius|education/.test(q)) return `${profile.name}'s visible Moodle coursework includes: ${profile.courses.join('; ')}. The degree programme and year are not confirmed in this profile.`;
  if (/skill|program|coding|c language/.test(q)) return profile.skills.length ? `Listed skills: ${profile.skills.join(', ')}.` : 'No confirmed skill claims have been added yet. The profile shows coursework, not self-assessed proficiency.';
  if (/project|achievement|award/.test(q)) return profile.projects.length ? `Listed projects: ${profile.projects.join('; ')}.` : 'No projects or achievements have been confirmed in the profile yet.';
  if (/language|speak/.test(q)) return profile.languages.length ? `Listed languages: ${profile.languages.join(', ')}.` : 'No language information has been added to the profile.';
  return 'I can answer about the courses, skills, projects, and languages recorded in this profile. If a fact is missing, I will say so instead of guessing.';
}
el('chat-form').addEventListener('submit', event => { event.preventDefault(); const input = el('question'); const text = input.value.trim(); if (!text) return; const messages = el('messages'); const user = document.createElement('div'); user.className = 'bubble user'; user.textContent = text; const bot = document.createElement('div'); bot.className = 'bubble bot'; bot.textContent = answer(text); messages.append(user, bot); input.value = ''; messages.scrollTop = messages.scrollHeight; });
loadProfile();
