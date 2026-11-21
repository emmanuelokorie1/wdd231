// Thank You Page JavaScript: Read and display submitted application details using URLSearchParams

const submissionContainer = document.querySelector('#submission-details');

if (submissionContainer) {
  const urlParams = new URLSearchParams(window.location.search);

  const firstName = urlParams.get('firstName') || '';
  const lastName = urlParams.get('lastName') || '';
  const orgTitle = urlParams.get('orgTitle') || 'Not specified';
  const email = urlParams.get('email') || '';
  const phone = urlParams.get('phone') || '';
  const organization = urlParams.get('organization') || '';
  const membership = urlParams.get('membership') || 'np';
  const description = urlParams.get('description') || 'No description provided.';
  const timestampRaw = urlParams.get('timestamp') || '';

  // Format membership level label
  let membershipDisplay = 'Non-Profit (NP) Membership';
  if (membership === 'bronze') membershipDisplay = 'Bronze Membership';
  if (membership === 'silver') membershipDisplay = 'Silver Membership';
  if (membership === 'gold') membershipDisplay = 'Gold Membership';

  // Format submission timestamp
  let formattedDate = 'Recent submission';
  if (timestampRaw) {
    const dateObj = new Date(timestampRaw);
    if (!isNaN(dateObj.getTime())) {
      formattedDate = dateObj.toLocaleString('en-US', {
        dateStyle: 'full',
        timeStyle: 'medium'
      });
    } else {
      formattedDate = timestampRaw;
    }
  }

  submissionContainer.innerHTML = `
    <div class="summary-card">
      <div class="summary-header">
        <h3>Application Summary</h3>
        <span class="summary-badge">${membershipDisplay}</span>
      </div>
      <div class="summary-grid">
        <div class="summary-item">
          <span class="summary-label">Applicant Name:</span>
          <span class="summary-value"><strong>${firstName} ${lastName}</strong></span>
        </div>
        <div class="summary-item">
          <span class="summary-label">Organizational Title:</span>
          <span class="summary-value">${orgTitle}</span>
        </div>
        <div class="summary-item">
          <span class="summary-label">Organization Name:</span>
          <span class="summary-value"><strong>${organization}</strong></span>
        </div>
        <div class="summary-item">
          <span class="summary-label">Email Address:</span>
          <span class="summary-value"><a href="mailto:${email}">${email}</a></span>
        </div>
        <div class="summary-item">
          <span class="summary-label">Phone Number:</span>
          <span class="summary-value"><a href="tel:${phone.replace(/[^0-9+]/g, '')}">${phone}</a></span>
        </div>
        <div class="summary-item">
          <span class="summary-label">Submission Date & Time:</span>
          <span class="summary-value">${formattedDate}</span>
        </div>
        <div class="summary-item full-width">
          <span class="summary-label">Organization Purpose:</span>
          <p class="summary-desc">${description}</p>
        </div>
      </div>
    </div>
  `;
}

