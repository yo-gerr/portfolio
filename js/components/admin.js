import { initializeTheme } from './theme.js';
import {
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  updateDoc
} from 'https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut
} from 'https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js';
import { auth, db } from '../firebase.js';

initializeTheme();

const stateEl = document.getElementById('admin-state');
const stateTitle = document.getElementById('admin-state-title');
const stateMessage = document.getElementById('admin-state-message');
const signInForm = document.getElementById('admin-sign-in-form');
const signInButton = document.getElementById('admin-sign-in');
const emailInput = document.getElementById('admin-email');
const passwordInput = document.getElementById('admin-password');
const signOutButton = document.getElementById('admin-sign-out');
const inboxEl = document.getElementById('admin-inbox');
const submissionsEl = document.getElementById('admin-submissions');
const countEl = document.getElementById('admin-count');
const refreshButton = document.getElementById('admin-refresh');

function showState(title, message, showSignIn = false) {
  stateEl.hidden = false;
  stateTitle.textContent = title;
  stateMessage.textContent = message;
  signInForm.hidden = !showSignIn;
  inboxEl.hidden = true;
}

function formatDate(timestamp) {
  if (!timestamp) return 'Pending timestamp';
  return timestamp.toDate().toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short'
  });
}

function renderSubmissions(submissions) {
  stateEl.hidden = true;
  inboxEl.hidden = false;
  countEl.textContent = `${submissions.length} message${submissions.length === 1 ? '' : 's'}`;
  submissionsEl.replaceChildren();

  if (!submissions.length) {
    const empty = document.createElement('p');
    empty.className = 'admin-empty';
    empty.textContent = 'No contact submissions yet.';
    submissionsEl.appendChild(empty);
    return;
  }

  submissions.forEach(({ id, data }) => {
    const article = document.createElement('article');
    article.className = `admin-submission admin-submission--${data.status === 'new' ? 'new' : 'archived'}`;

    const header = document.createElement('header');
    header.className = 'admin-submission-header';
    const title = document.createElement('h2');
    title.textContent = data.subject;
    const status = document.createElement('span');
    status.className = 'admin-status';
    status.textContent = data.status;
    header.append(title, status);

    const meta = document.createElement('p');
    meta.className = 'admin-submission-meta';
    meta.textContent = `${data.name} · ${data.email} · ${formatDate(data.createdAt)}`;

    const message = document.createElement('p');
    message.className = 'admin-submission-message';
    message.textContent = data.message;

    const action = document.createElement('button');
    action.className = 'admin-link';
    action.type = 'button';
    action.textContent = data.status === 'new' ? 'Archive' : 'Mark as new';
    action.addEventListener('click', async () => {
      action.disabled = true;
      try {
        await updateDoc(doc(db, 'contactSubmissions', id), {
          status: data.status === 'new' ? 'archived' : 'new'
        });
        await loadSubmissions();
      } catch {
        action.disabled = false;
        stateMessage.textContent = 'Unable to update this message. Please try again.';
      }
    });

    article.append(header, meta, message, action);
    submissionsEl.appendChild(article);
  });
}

async function loadSubmissions() {
  refreshButton.disabled = true;
  try {
    const submissionsQuery = query(collection(db, 'contactSubmissions'), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(submissionsQuery);
    renderSubmissions(snapshot.docs.map((submission) => ({ id: submission.id, data: submission.data() })));
  } catch {
    showState('Inbox unavailable', 'The messages could not be loaded. Check your Firebase configuration and rules, then try again.');
  } finally {
    refreshButton.disabled = false;
  }
}

signInForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  signInButton.disabled = true;
  try {
    await signInWithEmailAndPassword(auth, emailInput.value.trim(), passwordInput.value);
  } catch (error) {
    const message = error.code === 'auth/invalid-credential'
      ? 'The email or password is incorrect.'
      : 'Unable to sign in. Please try again.';
    showState('Sign-in failed', message, true);
  } finally {
    signInButton.disabled = false;
  }
});

signOutButton.addEventListener('click', () => signOut(auth));
refreshButton.addEventListener('click', loadSubmissions);

onAuthStateChanged(auth, (user) => {
  signOutButton.hidden = !user;
  if (!user) {
    showState('Private inbox', 'Sign in with your approved email and password to view submissions.', true);
    return;
  }
  loadSubmissions();
});
