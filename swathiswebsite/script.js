document.getElementById('contactForm').addEventListener('submit', async function (e) {
  e.preventDefault();

  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalBtnText = submitBtn.textContent;

  // Get form data
  const formData = new FormData(form);
  const submissionData = {
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
    timestamp: new Date().toISOString()
  };

  try {
    // Disable button and show loading state
    submitBtn.disabled = true;
    submitBtn.textContent = 'Saving...';

    // POST data to the Node.js backend to save to db.json
    const response = await fetch('/api/submissions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(submissionData)
    });

    if (!response.ok) {
      throw new Error('Failed to save to database');
    }

    const result = await response.json();
    console.log('Submission data saved to db.json:', result);

    // Success
    document.getElementById('formResponse').innerHTML =
      '<span style="color: #00796b; font-weight: 700;">✓ Message saved successfully!</span><br><span style="color: #004d40;">Submission logged to local database.</span>';
    form.reset();
  } catch (error) {
    // Network error or other issues
    document.getElementById('formResponse').innerHTML =
      '<span style="color: #d32f2f; font-weight: 700;">✗ Failed to save message.</span><br><span style="color: #004d40;">Please try again.</span>';
  } finally {
    // Re-enable button and restore text
    submitBtn.disabled = false;
    submitBtn.textContent = originalBtnText;
  }
});
