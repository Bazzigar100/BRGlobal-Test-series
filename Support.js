import React from 'react';

function Support() {
  return (
    <div className="support-container" style={{ maxWidth: 600, margin: '2rem auto', padding: 24, background: '#f9f9f9', borderRadius: 8 }}>
      <h2>Support & Community</h2>
      <p>For any help, join our WhatsApp group or contact us directly.</p>
      <a href="https://whatsapp.com/channel/0029Vb6AU1NCsU9Pa6dWFn1F" target="_blank" rel="noopener noreferrer" style={{ color: '#25D366', fontWeight: 'bold', fontSize: 18 }}>
        Join WhatsApp Group
      </a>
      <br /><br />
      <p>For payment or premium access issues, contact: <b>9454881411@fam</b> (UPI)</p>
      <p>Pay just <b>₹1</b> to unlock premium content!</p>
    </div>
  );
}

export default Support;
